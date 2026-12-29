import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Check, Plus, Minus, Play, Pause } from "@phosphor-icons/react";
import { useTranslation } from "@/hooks/useTranslation";
import { STACK } from "@/data/content";
import { Spark } from "@/components/aether/AetherHero";
import ScreenTour from "@/components/aether/ScreenTour";
import FounderMessage from "@/components/site/FounderMessage";
import CtaSection from "@/components/site/CtaSection";
import "./home.css";

const steps = {
  pt: [
    ["Selecione os arquivos", "Coloque a planilha de vendas no espaço de trabalho e escolha o modelo. Com um modelo e um endpoint locais, a IA pode rodar no seu dispositivo."],
    ["Confira o plano", "Peça um resumo das vendas por mês. Antes de seguir, confira quais colunas o agente pretende ler e como vai agrupar os valores."],
    ["Revise o resultado", "Compare os totais com a planilha original. Nas etapas com aprovação, você decide se o agente pode prosseguir."],
  ],
  en: [
    ["Select your files", "Add a sales spreadsheet to the workspace and choose a model. With a local model and endpoint, AI can run on your device."],
    ["Check the plan", "Ask for a monthly sales summary. Check which columns the agent plans to read and how it will group values before continuing."],
    ["Review the result", "Compare the totals against the original spreadsheet. You decide whether the agent can proceed on steps that require approval."],
  ],
};

function Paperwork({ isPt, step, next }) {
  const months = isPt ? ["Jan", "Fev", "Mar"] : ["Jan", "Feb", "Mar"];
  return (
    <button className="ac-artwork" type="button" onClick={next} data-step={step}
      aria-label={isPt ? "Avançar para a próxima etapa do exemplo" : "Show the next step of the example"}>
      <span className="ac-doc-stack" aria-hidden="true">
        <span className="ac-sheet ac-chart">
          <b>{isPt ? "Vendas" : "Sales"} <Check weight="bold"/></b>
          <span className="ac-bars">
            {months.map((m, i) => <span key={m} style={{ "--bar": [46, 88, 64][i] + "%" }}>{m}</span>)}
          </span>
        </span>
        <span className="ac-sheet ac-plan">
          <b>{isPt ? "Plano" : "Plan"} <Spark /></b>
          {(isPt ? ["Ler colunas", "Agrupar por mês", "Somar vendas"] : ["Read columns", "Group by month", "Add up sales"]).map(s => <span key={s}><Check />{s}</span>)}
        </span>
        <span className="ac-sheet ac-xlsx">
          <b>{isPt ? "vendas.xlsx" : "sales.xlsx"}</b>
          <span className="ac-cells" />
        </span>
        <span className="ac-folder">
          <img alt="" src="/assets/img/brand/logo-aether.png" loading="lazy" />
          <span>AetherCore</span>
        </span>
      </span>
      <span className="ac-art-caption" aria-hidden="true">{isPt ? "Exemplo ilustrativo" : "Illustrative example"} / 0{step + 1}</span>
    </button>
  );
}

function Workflow({ language }) {
  const [step, setStep] = useState(0);
  const isPt = language === "pt";
  return (
    <section id="synthesis" className="ac-width ac-workflow">
      <div data-reveal="left"><Paperwork step={step} isPt={isPt} next={() => setStep(n => (n + 1) % steps[language].length)} /></div>
      <div data-reveal>
        <p className="ac-eyebrow"><Spark />{isPt ? "O Aether na prática" : "Aether in practice"}</p>
        <h2 className="ac-heading">{isPt ? <>Uma planilha,<br /><em>três passos.</em></> : <>One spreadsheet,<br /><em>three steps.</em></>}</h2>
        <div className="ac-steps">
          {steps[language].map(([label, description], i) => (
            <div key={i} className="ac-step">
              <h3><button type="button" aria-controls={`ac-panel-${i}`} aria-expanded={i === step} aria-disabled={i === step} onClick={() => setStep(i)}>
                <span>0{i + 1}</span>{label}{i === step ? <Minus /> : <Plus />}
              </button></h3>
              <div id={`ac-panel-${i}`} aria-hidden={step !== i}><p>{description}</p></div>
            </div>
          ))}
        </div>
        <Link className="ac-text-link" to="/casos-de-uso">
          {isPt ? "Ver mais casos de uso" : "Explore more use cases"}<ArrowUpRight size={19}/>
        </Link>
      </div>
    </section>
  );
}

function Stack({ isPt, home }) {
  const band = useRef(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const node = band.current;
    const io = new IntersectionObserver(([entry]) => node.classList.toggle("in-view", entry.isIntersecting));
    io.observe(node);
    return () => io.disconnect();
  }, []);
  return (
    <section id="stack" className="ac-stack">
      <div className="ac-width ac-stack-head" data-reveal>
        <div>
          <p className="ac-eyebrow"><Spark />{home.stackKicker}</p>
          <h2 className="ac-heading">{isPt ? <>Por trás <em>da tela.</em></> : <>Behind <em>the screen.</em></>}</h2>
        </div>
        <div>
          <p>{home.stackDesc}</p>
          <Link className="ac-text-link" to="/arquitetura">{isPt ? "Explorar arquitetura" : "Explore architecture"}<ArrowUpRight size={19}/></Link>
        </div>
      </div>
      <div ref={band} className="ac-stack-roll" data-paused={paused} data-testid="stack-marquee">
        {[0,1].map(n => (
          <ul key={n} aria-hidden={n === 1}>
            {STACK.map(item => <li key={item.name}><img loading="lazy" src={item.src} alt="" />{item.name}</li>)}
          </ul>
        ))}
      </div>
      <div className="ac-stack-legend ac-width">
        <p>{home.stackCredit}</p>
        <button type="button" aria-pressed={paused} aria-label={isPt ? (paused ? "Retomar animação" : "Pausar animação") : (paused ? "Play animation" : "Pause animation")} onClick={() => setPaused(!paused)}>
          {paused ? <Play weight="fill"/> : <Pause weight="fill"/>}
        </button>
      </div>
      <a className="ac-ecosystem ac-width" href="https://monitorsmith.app/" target="_blank" rel="noopener noreferrer" data-testid="hero-link-monitorsmith">
        <span>{isPt ? "Também no ecossistema Exvorn" : "Also in the Exvorn ecosystem"}</span>
        <strong>MonitorSmith <ArrowRight /></strong>
      </a>
    </section>
  );
}

export default function Home() {
  const { t, language } = useTranslation();
  return (
    <div className="ac-home" data-testid="home-page">
      <ScreenTour />
      <Workflow language={language} />
      <Stack isPt={language === "pt"} home={t.HOME} />
      <FounderMessage />
      <CtaSection />
    </div>
  );
}
