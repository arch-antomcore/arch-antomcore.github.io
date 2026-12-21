import React from "react";
import { Container, Section, SectionHeader, Reveal } from "@/components/site/primitives";
import PageHero from "@/components/site/PageHero";
import CtaSection from "@/components/site/CtaSection";
import { useTranslation } from "@/hooks/useTranslation";
import { getLucideIcon } from "@/lib/iconHelper";
import { ImageBand, MEDIA } from "@/components/aether/GlassMedia";


const Sustentabilidade = () => {
  const { t, language } = useTranslation();
  const SUSTENTABILIDADE = t.SUSTENTABILIDADE;

  return (
    <div className="design-page" data-testid="sustentabilidade-page">
      <div id="sust-hero">
        <PageHero
          kicker={SUSTENTABILIDADE.kicker}
          lines={SUSTENTABILIDADE.title}
          lead={SUSTENTABILIDADE.lead}
          ghostWord={language === "en" ? "Green" : "Verde"}
          primary={{ label: language === "en" ? "Request early access" : "Solicitar acesso antecipado", to: "/#cta" }}
          secondary={{ label: language === "en" ? "See the product" : "Ver o produto", to: "/produto" }}
        />
      </div>

      <ImageBand
        media={MEDIA.forest}
        testId="sust-image-band"
        kicker={language === "en" ? "Energy use and measurement" : "Consumo de energia e medição"}
        lines={
          language === "en"
            ? [{ t: "Measure before" }, { t: "claiming" }, { t: "savings.", serif: true }]
            : [{ t: "Medir antes de" }, { t: "afirmar" }, { t: "economia.", serif: true }]
        }
        caption={
          language === "en"
            ? "Local inference may reduce calls to remote providers, but it uses energy on the selected hardware. Its impact depends on the model, device, runtime, utilization, and electricity mix. We have not yet measured energy or water savings."
            : "A inferência local pode reduzir chamadas a provedores remotos, mas consome energia no hardware escolhido. O impacto depende do modelo, dispositivo, runtime, utilização e matriz elétrica. Ainda não medimos economia de energia ou água."
        }
      />

      <Section className="liquid-divider" id="sust-cards">
        <Container>
          <SectionHeader
            kicker={SUSTENTABILIDADE.kicker}
            title={SUSTENTABILIDADE.cardsTitle}
            desc={SUSTENTABILIDADE.cardsDesc}
          />
          <div className="mt-10 grid gap-5 md:gap-6 lg:grid-cols-3">
            {SUSTENTABILIDADE.cards.map((c, i) => {
              const IconComponent = getLucideIcon(c.icon);

              return (
                <Reveal key={c.t} delay={i * 0.08}>
                  <article
                    className="aether-card flex h-full flex-col p-8"
                    data-cursor="hover"
                    data-testid={`sust-card-${i}`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="aether-card-icon">
                        <IconComponent className="h-6 w-6" strokeWidth={1.8} />
                      </span>
                      <span className="font-mono text-[11px] font-semibold tracking-[0.3em] text-[#211d18]/30">
                        //{String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <span className="aether-card-label mt-7 text-[#211d18]/70">{c.t}</span>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-[#211d18]/60">{c.d}</p>
                    <span className="mt-6 block h-px w-full bg-[#211d18]/[0.07]" aria-hidden="true" />
                    <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.28em] text-[#211d18]/35">
                      {language === "en" ? "Local-first impact" : "Impacto local-first"}
                    </span>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      <CtaSection />
    </div>
  );
};

export default Sustentabilidade;
