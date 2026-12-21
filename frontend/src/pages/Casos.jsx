import React from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { Container, Section, SectionHeader, Kicker, Reveal, Chip } from "@/components/site/primitives";
import PageHero from "@/components/site/PageHero";
import CtaSection from "@/components/site/CtaSection";
import { SpotlightCard } from "@/components/site/interactions";
import ComparisonTable from "@/components/site/ComparisonTable";
import EditorialChapters from "@/components/aether/EditorialChapters";
import { ImageBand, MEDIA } from "@/components/aether/GlassMedia";

const Casos = () => {
  const { t, language } = useTranslation();
  const CASOS = t.CASOS;

  return (
    <div className="design-page" data-testid="casos-de-uso-page">
      <div id="casos-hero">
        <PageHero
          kicker={CASOS.kicker}
          lines={CASOS.title}
          lead={CASOS.lead}
          ghostWord={language === "en" ? "Cases" : "Casos"}
          primary={{
            label: language === "en" ? "Request early access" : "Solicitar acesso antecipado",
            to: "/#cta"
          }}
          secondary={{
            label: language === "en" ? "View architecture" : "Ver arquitetura",
            to: "/arquitetura"
          }}
        />
      </div>

      <Section id="casos-problem" className="liquid-divider">
        <Container>
          <SectionHeader kicker={CASOS.problemKicker} title={CASOS.problemTitle} desc={CASOS.problemDesc} />
        </Container>
        <EditorialChapters
          items={CASOS.steps}
          leftLabel={language === "en" ? "STEP" : "PASSO"}
          hoverLabel={language === "en" ? "Read" : "Ler"}
        />
      </Section>

      <div id="casos-compare">
        <ComparisonTable />
      </div>

      <ImageBand
        media={MEDIA.office}
        testId="casos-image-band"
        kicker={language === "en" ? "Local or remote, by configuration" : "Local ou remoto, conforme a configuração"}
        lines={
          language === "en"
            ? [{ t: "Inference can run" }, { t: "locally", serif: true }, { t: "when configured." }]
            : [{ t: "A inferência pode" }, { t: "ocorrer localmente", serif: true }, { t: "quando configurada." }]
        }
        caption={
          language === "en"
            ? "With a local model and endpoint configured, inference may run on the device. Remote providers, updates, and integrations may use the network."
            : "Com modelo e endpoint locais configurados, a inferência pode ocorrer no dispositivo. Provedores remotos, atualizações e integrações podem usar a rede."
        }
      />

      <Section id="casos-audience" className="liquid-divider">
        <Container>
          <SectionHeader kicker={CASOS.audienceKicker} title={CASOS.audienceTitle} desc={CASOS.audienceDesc} />
          <div className="mt-10 grid gap-4 md:gap-5 sm:grid-cols-2">
            {CASOS.audience.map((a, i) => (
              <Reveal key={a.t} delay={(i % 2) * 0.08}>
                <SpotlightCard
                  as="article"
                  cursorText={language === "en" ? "Read" : "Ler"}
                  className="h-full rounded-[28px] bg-[var(--card)] border border-[#211d18]/10 p-8 hover:border-[#0038FF] hover:-translate-y-1 transition-all duration-500"
                >
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="design-number text-[#0038FF] text-4xl leading-none font-black">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px flex-1 bg-[#211d18]/10" />
                  </div>
                  <h3 className="aether-font-display font-bold uppercase tracking-tight text-xl md:text-2xl leading-[1.02] text-[#211d18]">{a.t}</h3>
                  <p className="mt-4 text-sm text-[#211d18]/60 leading-relaxed">{a.d}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaSection />
    </div>
  );
};

export default Casos;
