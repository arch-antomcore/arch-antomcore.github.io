import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, ArrowsOut, Plus, Quotes, X } from "@phosphor-icons/react";
import { useTranslation } from "@/hooks/useTranslation";
import "./FounderMessage.css";

const LINKEDIN_URL = "https://www.linkedin.com/in/matheus-peres-da-silva/";
const AUTHOR = "Matheus Peres da Silva";
const IMAGES = [
  { src: "/founder.jpg", pt: AUTHOR, en: AUTHOR },
  { src: "/assets/img/gallery/linkedin-1.jpg", pt: "Seletor de modelos do Aether", en: "Aether model picker" },
  { src: "/assets/img/gallery/linkedin-2.jpg", pt: "Extensões do editor", en: "Editor extensions" },
  { src: "/assets/img/gallery/linkedin-3.jpg", pt: "Criação de uma página HTML", en: "Creating an HTML page" },
  { src: "/assets/img/gallery/linkedin-4.jpg", pt: "Resultado no navegador", en: "Result in the browser" },
];

const OriginalPost = () => (
  <div className="letter-body" lang="pt-BR">
    <p>
      Não foi um rebrand para parecer maior.
    </p>
    <p>
      Foi um rebrand porque o <strong>Aether</strong> ficou maior. 🔥
    </p>
    <p>
      Quando comecei isso, eu estava tentando construir um assistente de IA que eu realmente quisesse usar.
    </p>
    <p>
      Hoje, olho para o projeto e vejo um ecossistema em construção: o{" "}
      <Link to="/">
        AetherCore
      </Link>{" "}
      como hub de agentes e modelos, o{" "}
      <Link to="/arquitetura">
        Quintessence
      </Link>{" "}
      como IDE integrada e um{" "}
      <Link to="/arquitetura">
        Kernel próprio, escrito em Rust
      </Link>
      , decidindo o que pode ou não pode acontecer por baixo de tudo.
    </p>
    <p>
      A identidade antiga simplesmente já não contava essa história.
    </p>
    <p>
      Por isso o Aether ganhou uma nova logo, um novo site e um design system próprio, mais sólido, mais vivo e muito menos “IA genérica com brilho neon”.
    </p>
    <p>
      Mas essa mudança não foi só visual. O produto também atravessou a tela:
    </p>
    <div className="letter-list">
      <p>🎬 <strong>AetherCore</strong> é o cockpit.</p>
      <p>💻 <strong>Quintessence</strong> (Nossa nova IDE) é onde a ideia vira código.</p>
      <p>🛡️ E o <strong>runtime em Rust</strong> coordena parte da execução.</p>
    </div>
    <p>
      Dentro da IDE, o agente entende o projeto aberto, conversa com contexto, propõe arquivos e alterações, mostra o diff e pede aprovação antes de agir.
    </p>
    <p>
      Eu não coloquei um chatbot dentro de um editor. Eu construí uma ponte entre inteligência, código e ação. ⚡
    </p>
    <p>
      Também parei de tratar um único modelo como se ele precisasse ser bom em tudo. O Aether funciona mais como uma equipe:
    </p>
    <ul>
      <li><strong>Granite</strong> organiza.</li>
      <li><strong>GLM</strong> raciocina.</li>
      <li><strong>Qwen</strong> constrói.</li>
      <li>
        <Link to="/arquitetura">
          Rust
        </Link>{" "}
        mantém tudo sob controle. 🦀
      </li>
    </ul>
    <p>
      O modelo propõe. O fluxo mostra controles. Você revisa.
    </p>
    <p>
      É isso que eu queria que a nova marca transmitisse: autonomia sem perder o controle. Ambição sem virar fumaça. Tecnologia avançada sem tirar o usuário do comando.
    </p>
    <p>
      A próxima etapa é levar essa base a usuários: beta público, fluxos mensuráveis com arquivos e evolução guiada pelo que realmente funciona.
    </p>
    <p>
      Produto desenvolvido no Brasil. AetherCore para trabalho real, com modelos e endpoints configuráveis, contexto de workspace e revisão humana nas ações suportadas. 🇧🇷
    </p>
    <p>
      O foco agora é transformar o fluxo de ponta a ponta em uma experiência de uso forte: modelo, workspace, ferramentas, aprovações e destino dos dados.
    </p>
    <p>
      Essa é a nova cara do projeto. E, honestamente? Ainda estamos só começando. 🚀
    </p>
    <p>
      Direção: núcleo gratuito planejado, oferta pendente; escala organizacional em definição.
    </p>
  </div>
);

const TranslatedPost = () => (
  <div className="letter-body" lang="en">
    <p>I didn’t change the brand to make the project look bigger.</p>
    <p>I changed it because <strong>Aether</strong> had grown. 🔥</p>
    <p>When I started this, I was trying to build an AI assistant I’d actually want to use.</p>
    <p>
      Today I see an ecosystem taking shape. <Link to="/">AetherCore</Link> brings agents and models together,{" "}
      <Link to="/arquitetura">Quintessence</Link> serves as the integrated IDE, and our{" "}
      <Link to="/arquitetura">kernel, written in Rust</Link>, decides what can happen under the hood.
    </p>
    <p>The old identity simply didn’t tell that story anymore.</p>
    <p>So Aether got a new logo, a new website and its own design system. It feels more solid, more alive and a lot less like “generic AI with a neon glow.”</p>
    <p>The product grew beyond the screen, too.</p>
    <div className="letter-list">
      <p>🎬 <strong>AetherCore</strong> is the cockpit.</p>
      <p>💻 <strong>Quintessence</strong>, our new IDE, is where ideas become code.</p>
      <p>🛡️ The <strong>Rust runtime</strong> coordinates part of the execution.</p>
    </div>
    <p>Inside the IDE, the agent understands the open project, keeps track of context as we talk, proposes files and edits, shows the diff and asks for approval before acting.</p>
    <p>I didn’t put a chatbot inside an editor. I built a bridge between intelligence, code and action. ⚡</p>
    <p>I also stopped expecting a single model to be good at everything. Aether works more like a team.</p>
    <ul>
      <li><strong>Granite</strong> organizes.</li>
      <li><strong>GLM</strong> reasons.</li>
      <li><strong>Qwen</strong> builds.</li>
      <li><Link to="/arquitetura">Rust</Link> keeps everything under control. 🦀</li>
    </ul>
    <p>The model proposes. The workflow shows the controls. You review.</p>
    <p>That’s what I wanted the new brand to convey. Autonomy without losing control. Ambition without hype. Advanced technology that keeps you in charge.</p>
    <p>Our next step is to get this into people’s hands through a public beta, measurable file workflows and improvements guided by what actually works.</p>
    <p>Built in Brazil. AetherCore for real work, with configurable models and endpoints, workspace context and human review for supported actions. 🇧🇷</p>
    <p>The focus now is making the whole experience work well, from the model and workspace to the tools, approvals and where the data goes.</p>
    <p>This is the new face of the project. And honestly? We’re just getting started. 🚀</p>
    <p>We plan to offer a free core. The offer is pending and we’re still defining how to scale it for organizations.</p>
  </div>
);

const PhotoViewer = ({ index, setIndex, language, opener }) => {
  const pt = language === "pt";
  const photo = IMAGES[index];
  const move = (step) => setIndex((i) => (i + step + IMAGES.length) % IMAGES.length);
  return (
    <Dialog.Root open={Boolean(photo)} onOpenChange={(open) => { if (!open) setIndex(null); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="letter-shade" data-lenis-prevent />
        <Dialog.Content
          className="letter-viewer"
          data-testid="founder-lightbox"
          data-lenis-prevent
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            opener.current?.focus({ preventScroll: true });
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              move(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}
        >
          <div className="letter-viewer__bar">
            <Dialog.Title aria-live="polite">{photo?.[language]}</Dialog.Title>
            <Dialog.Close data-testid="founder-lightbox-close" aria-label={pt ? "Fechar imagem" : "Close image"}>
              <X size={22} />
            </Dialog.Close>
          </div>
          <img key={photo?.src} src={photo?.src} alt={photo?.[language]} width={index === 0 ? 560 : 1000} />
          <div className="letter-viewer__bar">
            <button type="button" onClick={() => move(-1)} aria-label={pt ? "Imagem anterior" : "Previous image"}><ArrowLeft size={20} /></button>
            <Dialog.Description>{index + 1} / {IMAGES.length}</Dialog.Description>
            <button type="button" onClick={() => move(1)} aria-label={pt ? "Próxima imagem" : "Next image"}><ArrowRight size={20} /></button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

const FounderMessage = () => {
  const { language } = useTranslation();
  const pt = language === "pt";
  const [expanded, setExpanded] = useState(false);
  const [original, setOriginal] = useState(false);
  const [photo, setPhoto] = useState(null);
  const opener = useRef(null);
  const toggle = useRef(null);
  const preview = (index, button) => {
    opener.current = button;
    setPhoto(index);
  };
  const closeLetter = () => {
    setExpanded(false);
    toggle.current?.focus({ preventScroll: true });
    toggle.current?.scrollIntoView({ block: "center" });
  };
  const less = pt ? "Recolher mensagem" : "Collapse message";
  const more = pt ? "Ler a mensagem completa" : "Read the full message";

  return (
    <section id="founder" className="letter" data-testid="founder-message-section">
      <article className="letter-spread" data-testid="founder-card">
        <figure className="letter-print">
          <button
            type="button"
            className="letter-portrait"
            aria-label={pt ? "Ampliar foto de Matheus Peres da Silva" : "Enlarge photo of Matheus Peres da Silva"}
            onClick={(event) => preview(0, event.currentTarget)}
          >
            <img src={IMAGES[0].src} alt={AUTHOR} loading="lazy" decoding="async" width="400" height="400" />
            <span>{AUTHOR}<ArrowsOut size={20} aria-hidden="true" /></span>
            <svg className="letter-ink" viewBox="0 0 70 80" stroke="currentColor" strokeLinecap="round" fill="none" strokeWidth="5" aria-hidden="true">
              <path d="M10 42Q16 28 15 8M30 51Q42 33 55 26M39 69Q54 64 63 66" />
            </svg>
          </button>
        </figure>

        <div className="letter-column">
          <h2 className="letter-kicker">
            <Quotes weight="fill" aria-hidden="true" size={26} />
            {pt ? "Do fundador do AetherCore" : "From the founder of AetherCore"}
          </h2>
          <blockquote className="letter-quote">
            {pt
              ? <>“Quando comecei isso, eu estava tentando construir um assistente de IA que eu <em>realmente quisesse usar.”</em></>
              : <>“When I started this, I was trying to build an AI assistant <em>I’d actually want to use.”</em></>}
          </blockquote>
          <div className="letter-actions">
            <button
              type="button"
              className="letter-button"
              ref={toggle}
              aria-expanded={expanded}
              aria-controls="founder-post-copy"
              onClick={() => setExpanded((value) => !value)}
            >
              {expanded ? less : more}<Plus aria-hidden="true" size={20} />
            </button>
            <a className="letter-button" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" data-testid="founder-linkedin-box">
              LinkedIn <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>

          <div
            id="founder-post-copy"
            className="letter-expanded"
            hidden={!expanded}
            onKeyDown={(event) => {
              if (event.key === "Escape" && photo === null) closeLetter();
            }}
          >
            {expanded && (
              <>
                <h3>{AUTHOR}</h3>
                <p>{pt ? "Fundador e arquiteto do AetherCore" : "Founder and architect of AetherCore"}</p>
                {!pt && (
                  <button className="letter-language" type="button" onClick={() => setOriginal((value) => !value)}>
                    {original ? "Read in English" : "Read the original in Portuguese"}
                  </button>
                )}
                {(pt || original) ? <OriginalPost /> : <TranslatedPost />}
                <p className="letter-tags" lang="pt-BR">#Aether #AetherCore #Quintessence #InteligenciaArtificial #AgentesDeIA #Rust #LocalFirst #DesignBrasileiro #TecnologiaBrasileira #Exvorn</p>
                <h3>{pt ? "Imagens da publicação original" : "Images from the original post"}</h3>
                <div className="letter-strip">
                  {IMAGES.slice(1).map((image, i) => (
                    <button type="button" key={image.src}
                      data-testid={i === 0 ? "founder-gallery-main" : `founder-gallery-thumb-${i}`}
                      onClick={(event) => preview(i + 1, event.currentTarget)}>
                      <img src={image.src} loading="lazy" alt={image[language]} />
                    </button>
                  ))}
                </div>
                <button className="letter-button" type="button" onClick={closeLetter}>
                  {less}<ArrowUp aria-hidden="true" size={18} />
                </button>
              </>
            )}
          </div>
        </div>
      </article>
      <PhotoViewer index={photo} setIndex={setPhoto} language={language} opener={opener} />
    </section>
  );
};

export default FounderMessage;
