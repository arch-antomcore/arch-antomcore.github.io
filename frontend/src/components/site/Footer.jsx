import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";
import { ArrowUp } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";
import { Magnetic } from "@/components/site/interactions";
import { useReducedMotion } from "@/lib/motionPreference";
import "./Footer.css";

const Footer = () => {
  const location = useLocation();
  const lenis = useLenis();
  const shouldReduceMotion = useReducedMotion();
  const { t, language, setLanguage } = useTranslation();
  const { BRAND, FOOTER_LINKS } = t;
  const isPt = language === "pt";

  const scrollToTarget = (target) => {
    if (lenis) {
      lenis.start();
      lenis.resize?.();
      lenis.scrollTo(target, {
        offset: typeof target === "number" ? 0 : -80,
        duration: shouldReduceMotion ? 0 : 1.2,
        immediate: shouldReduceMotion,
        force: true,
      });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: shouldReduceMotion ? "auto" : "smooth" });
    } else {
      target.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth", block: "start" });
    }
  };

  const scrollToTop = () => scrollToTarget(0);

  const handleLinkClick = (e, to) => {
    if (!to || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const [path, fragment] = to.split("#");
    const targetPath = path || location.pathname;
    const targetHash = fragment ? `#${fragment}` : "";
    // Changed routes and hashes use Link/Router, then Layout performs one
    // scroll. An already-current URL needs an explicit repeat scroll.
    if (targetPath !== location.pathname || targetHash !== location.hash) return;
    const target = targetHash ? document.getElementById(fragment) : 0;
    if (target === null) return;
    e.preventDefault();
    scrollToTarget(target);
  };

  const sections = [
    {
      title: isPt ? "Produto" : "Product",
      links: [
        { to: "/", label: isPt ? "Início" : "Home" },
        { to: "/produto", label: isPt ? "Produto" : "Product" },
        { to: "/produto#funcionamento", label: isPt ? "Como funciona" : "How it works" },
        { to: "/casos-de-uso", label: isPt ? "Casos de uso" : "Use cases" },
        { to: "/casos-de-uso#comparison-section", label: isPt ? "Caminhos dos dados" : "Data paths" },
        { to: "/produto#edicoes", label: isPt ? "Planos e edições" : "Plans and editions" },
        { to: "/precos", label: isPt ? "Preços" : "Pricing" },
        { to: "/validacao", label: isPt ? "Status do produto" : "Product status" },
      ],
    },
    {
      title: isPt ? "Tecnologia" : "Technology",
      links: [
        { to: "/arquitetura", label: isPt ? "Arquitetura" : "Architecture" },
        { to: "/arquitetura#seguranca", label: isPt ? "Segurança local" : "Local security" },
        { to: "/sobre#paradigma", label: isPt ? "Motor duplo" : "Twin engine" },
        { to: "/plugins", label: "Plugins" },
        { to: "/plugins#mcp", label: "MCP" },
        { to: "/roadmap", label: "Roadmap" },
        { to: "/ecossistema", label: isPt ? "Ecossistema" : "Ecosystem" },
        { href: "https://monitorsmith.app/", label: "MonitorSmith ↗" },
      ],
    },
    {
      title: "Exvorn",
      links: [
        { to: "/sobre", label: isPt ? "Sobre nós" : "About us" },
        { to: "/sobre#equipe", label: isPt ? "Equipe" : "Team" },
        { to: "/blog", label: "Blog" },
        { to: "/principios", label: isPt ? "Princípios" : "Principles" },
        { to: "/sustentabilidade", label: isPt ? "Sustentabilidade" : "Sustainability" },
        { to: "/privacidade", label: isPt ? "Privacidade" : "Privacy" },
        { to: "/sobre#licenciamento", label: isPt ? "Termos e licenças" : "Terms and licensing" },
        { to: "/referencias", label: isPt ? "Referências" : "References" },
      ],
    },
    {
      title: isPt ? "Suporte" : "Support",
      links: [
        { to: "/faq", label: isPt ? "Dúvidas frequentes" : "FAQ" },
        { to: "/validacao", label: isPt ? "Limites do beta" : "Beta limitations" },
        { to: "/arquitetura", label: isPt ? "Limites do workspace" : "Workspace limits" },
        { to: "/plugins", label: isPt ? "Extensões" : "Extensions" },
        { to: "/dossie", label: isPt ? "Dossiê de segurança" : "Security brief" },
        { to: "/dossie#plano", label: isPt ? "Plano de contingência" : "Contingency plan" },
        { to: "/#cta", label: isPt ? "Fale conosco" : "Contact us" },
        ...FOOTER_LINKS,
      ],
    },
  ];

  return (
    <footer className="ac-footer" data-testid="site-footer" data-cursor="hidden">
      <motion.div
        className="ac-footer-layout"
        initial={shouldReduceMotion ? false : { y: 18, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="ac-footer-header">
          <Link to="/" onClick={(event) => handleLinkClick(event, "/")} className="ac-footer-logo" data-testid="footer-brand-logo">
            <img src="/assets/img/brand/logo-aether.png" alt="" width="64" height="64" />
            {BRAND.name}
          </Link>
          <a href="mailto:business@exvorn.tech" className="ac-footer-email" data-testid="footer-email-link">
            business@exvorn.tech
          </a>
          <p>{BRAND.version}</p>
        </div>
        <nav className="ac-footer-links" aria-label={isPt ? "Mapa do site" : "Site map"}>
          {sections.map(({ title, links }) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>
                {links.map(({ to, href, label }) => (
                  <li key={to || href}>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
                    ) : (
                      <Link to={to} onClick={(event) => handleLinkClick(event, to)}>{label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="ac-footer-base">
          <p>{BRAND.copyright}</p>
          <div className="ac-footer-language" role="group" aria-label={isPt ? "Idioma" : "Language"}>
            {["pt", "en"].map((code) => (
              <button key={code} type="button" onClick={() => setLanguage(code)} aria-pressed={language === code}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <Magnetic strength={0.23}>
            <button
              className="ac-footer-up"
              type="button"
              onClick={scrollToTop}
              data-testid="footer-back-to-top"
              aria-label={isPt ? "Voltar ao topo" : "Back to top"}
            >
              <ArrowUp size={21} aria-hidden="true" />
            </button>
          </Magnetic>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
