import * as THREE from "three";

// Aster is a single soft star. Fur is made of tapered ribbons grown in the
// local coordinate system of each arm, so the pile follows the gesture.
const TAU = Math.PI * 2;
const { sin, cos, sqrt, max, min } = Math;
const clamp = (v) => min(1, max(0, v));

function seededRandom() {
  let seed = 271828;
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function tuft(random, count, arm) {
  const vertices = new Float32Array(count * 9);
  const shades = new Uint8Array(count * 3);
  const radius = arm ? arm.radius : 0.795;
  const base = 0.39;
  const reach = arm ? arm.reach : 0;
  const capFraction = radius / (reach - base + radius);
  const width = (arm ? 1.06 : 1.74) / sqrt(count);
  const bend = arm ? arm.bend : 0;

  for (let i = 0; i < count; i++) {
    // Uniform sampling on a sphere or on the walls and cap of a capsule.
    const azimuth = TAU * random();
    const v = random();
    const cap = arm && v < capFraction;
    const nx = arm ? (cap ? v / capFraction : 0) : 2 * v - 1;
    const circle = sqrt(1 - nx * nx);
    const ny = circle * cos(azimuth);
    const nz = circle * sin(azimuth);
    const u = cap ? 1 : (1 - v) / (1 - capFraction);
    const r = arm ? radius * (1 + 0.28 * (1 - u) ** 2) : radius;
    const x = (arm ? base + (reach - base) * u : 0) + nx * r;
    const y = ny * r + bend * u * u;
    const z = nz * r * (arm ? 1.05 : 0.62);

    // Comb the fibres in broad curls, with finer clumps and flyaways.
    const wave = sin(x * 12 + 3 * sin(y * 6) + z * 9);
    const clump = sin(x * 47 + y * 17 + wave * 2 + sin(z * 39));
    const swirl = sin(29 * y - z * 22 + wave * 2) + 0.46 * clump;
    const length = (0.076 + 0.09 * random() + 0.015 * clump) * (arm ? 1 : 1.13);
    const jitter = () => (random() - 0.5) * 0.53;
    const dx = nx * 0.72 + (arm ? 0.54 : -y * 0.38) + wave * 0.23 + jitter();
    const dy = ny * 0.74 - 0.23 + swirl * 0.22 + (arm ? 0 : x * 0.4) + jitter();
    const dz = nz * 0.73 + 0.22 * sin(y * 30 + 3 * wave) + jitter();
    const a = random() * TAU;
    const b = random() * 2 - 1;
    const w = width * (0.55 + 0.85 * random());
    const wx = cos(a) * w, wy = sin(a) * w, wz = b * w;
    const k = i * 9;
    vertices[k] = x - wx;
    vertices[k + 1] = y - wy;
    vertices[k + 2] = z - wz;
    vertices[k + 3] = x + wx;
    vertices[k + 4] = y + wy;
    vertices[k + 5] = z + wz;
    vertices[k + 6] = x + dx * length;
    vertices[k + 7] = y + dy * length;
    vertices[k + 8] = z + dz * length;

    const angle = arm ? arm.angle : 0;
    const light = (-0.46 * cos(angle) + 0.74 * sin(angle)) * nx +
      (0.46 * sin(angle) + 0.74 * cos(angle)) * ny + nz * 0.52;
    // Occlusion at the valleys between arms and directly under the eyes.
    const ex = (Math.abs(x) - 0.218) / 0.24;
    const ey = (y - 0.02) / 0.37;
    const ao = arm ? clamp((x - 0.48) * 1.65) :
      1 - (z > 0 ? 0.85 * clamp(2.2 - ex * ex - ey * ey) : 0);
    const shade = (0.46 + 0.265 * light + 0.045 * clump + 0.045 * swirl +
      0.13 * (random() - 0.5)) * (0.46 + 0.54 * ao);
    const t = i * 3;
    shades[t] = shades[t + 1] = clamp(shade - 0.35) * 255;
    shades[t + 2] = clamp(shade + 0.09 + random() * 0.24) * 255;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
  geometry.setAttribute("shade", new THREE.BufferAttribute(shades, 1, true));
  geometry.computeBoundingSphere();
  return geometry;
}

const furMaterial = () => new THREE.ShaderMaterial({
  side: THREE.DoubleSide,
  vertexShader: `
    attribute float shade;
    varying float tint;
    void main() {
      tint = shade;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }`,
  fragmentShader: `
    varying float tint;
    void main() {
      vec3 dark = vec3(.012, .014, .26);
      vec3 blue = vec3(.005, .16, 1.);
      vec3 ice = vec3(.43, .72, 1.);
      vec3 fur = mix(dark, blue, smoothstep(.05, .67, tint));
      gl_FragColor = vec4(mix(fur, ice, pow(smoothstep(.57, 1.07, tint), 1.85)), 1.);
    }`,
});

// Highlights are drawn in eye space to keep the catchlights crisp at
// phone resolution. The gaze uniform lives on the curved cornea.
function makeEye(side, gaze) {
  const material = new THREE.ShaderMaterial({
    uniforms: { gaze: { value: gaze }, side: { value: side } },
    vertexShader: `
      varying vec3 sphere;
      void main() {
        sphere = normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec3 sphere;
      uniform vec2 gaze;
      uniform float side;
      void main() {
        vec2 p = sphere.xy;
        vec2 q = (p - gaze + vec2(side*.064, .01)) * vec2(1.58, 1.66);
        float edge = 1. - smoothstep(.98,1.015,length(q));
        float glow = clamp(.62 - p.x*.27 + p.y*.32 + sphere.z*.38, 0., 1.);
        vec3 pearl = mix(vec3(.57,.63,.82),vec3(1.,.998,.96),glow);
        pearl -= vec3(.24,.20,.1) * pow(1. - abs(sphere.z), 1.9);
        float refl = smoothstep(.46, 1., length(q)) * .038;
        vec3 iris = vec3(.029,.027,.044) + refl + max(0.,q.y)*vec3(.062,.06,.072);
        iris += .91*(1. - smoothstep(.122,.168,length((q - vec2(-.36,.51))*vec2(.87,1.5))));
        iris += .54*(1. - smoothstep(.055,.083,length((q - vec2(-.11,.60))*vec2(.91,1.45))));
        gl_FragColor = vec4(mix(pearl, iris, edge),1.);
      }`,
  });
  const eye = new THREE.Mesh(new THREE.SphereGeometry(1, 52, 38), material);
  eye.position.set(0.218 * side, 0.045, 0.613);
  eye.rotation.z = -0.058 * side;
  eye.scale.set(0.212, 0.335, 0.157);
  return eye;
}

export function coreModel(density = 1) {
  const random = seededRandom();
  const body = new THREE.Group();
  const pile = furMaterial();
  const lining = new THREE.MeshBasicMaterial({ color: 0x0612a9 });
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.8, 48, 30), lining);
  hub.scale.z = 0.62;
  body.add(hub, new THREE.Mesh(tuft(random, Math.round(54000 * density), null), pile));
  const arms = [
    [1.13, 0.272, -0.035], [1.16, 0.275, -0.055], [1.13, 0.275, 0.034],
    [1.11, 0.269, -0.02], [1.18, 0.278, 0.03], [1.11, 0.279, 0.036],
    [1.14, 0.285, -0.03], [1.16, 0.273, 0.04],
  ].map(([reach, radius, bend], i) => {
    const angle = (i / 8) * TAU;
    const arm = new THREE.Group();
    const length = reach - 0.39;
    const core = new THREE.Mesh(new THREE.CapsuleGeometry(radius * 0.99, length, 10, 28), lining);
    core.position.set(0.39 + length / 2, bend / 2, 0);
    core.rotation.z = Math.atan2(bend, length) - Math.PI / 2;
    const geometry = tuft(random, Math.round(16800 * density), { reach, radius, bend, angle });
    arm.add(core, new THREE.Mesh(geometry, pile));
    arm.rotation.z = angle;
    body.add(arm);
    return arm;
  });
  const gaze = new THREE.Vector2(-0.195, 0);
  const eyes = [-1, 1].map(side => makeEye(side, gaze));
  body.add(...eyes);
  return { body, arms, eyes, gaze };
}
