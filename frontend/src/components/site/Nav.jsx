import React, { useCallback, useEffect, useState, useRef, useId } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/lib/motionPreference";
import { useLenis } from "lenis/react";
import { List as Menu, X, ArrowUpRight } from "@phosphor-icons/react";
import { ScrollProgress } from "@/components/site/interactions";
import { ExpandableTabs } from "@/components/ui/expandable-tabs";
import { useTranslation } from "@/hooks/useTranslation";
import { CONTENT_PT } from "../../data/content";
import "./Nav.css";

const primaryRoutes = ["/produto", "/ecossistema", "/precos", "/blog"];
const menuGroups = [
  { pt: "AetherCore", en: "AetherCore", routes: ["/arquitetura", "/plugins", "/casos-de-uso", "/validacao"] },
  { pt: "Exvorn", en: "Exvorn", routes: ["/sobre", "/principios", "/sustentabilidade", "/roadmap"] },
  { pt: "Recursos", en: "Resources", routes: ["/faq", "/dossie", "/referencias", "/privacidade"] },
];
const extraPages = [
  { pt: "Roadmap", en: "Roadmap", to: "/roadmap" },
  { pt: "Dossiê técnico", en: "Technical brief", to: "/dossie" },
  { pt: "Referências", en: "References", to: "/referencias" },
  { pt: "Privacidade", en: "Privacy", to: "/privacidade" },
];

const Brand = ({ name }) => (
  <span className="ac-nav-brand">
    <img src="/assets/img/brand/logo-aether.png" alt="" fetchPriority="high" decoding="async" />
    {name}
  </span>
);

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { t, language, setLanguage } = useTranslation();
  const lastScrollY = useRef(0);
  const menuId = useId();
  const menuRef = useRef(null);
  const menuOpenRef = useRef(null);
  const menuCloseRef = useRef(null);
  const moreId = useId();
  const moreRef = useRef(null);
  const moreButtonRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const isPt = language === "pt";
  const navLabel = isPt ? "Menu principal" : "Main navigation";
  const translatedTabs = CONTENT_PT.NAV_LINKS.map(({ to, label }) => ({
    to,
    title: t.NAV_LINKS.find((link) => link.to === to)?.label ?? label,
  })).concat(extraPages.map((page) => ({ to: page.to, title: page[language] })));
  const activeIndex = translatedTabs.findIndex(({ to }) => (
    location.pathname === to || (to !== "/" && location.pathname.startsWith(`${to}/`))
  ));
  const currentRoute = translatedTabs[activeIndex]?.to;
  const moreActive = menuGroups.some(({ routes }) => routes.includes(currentRoute));

  const updateHeader = useCallback((scrollY) => {
    const currentScrollY = Math.max(0, scrollY);
    const isScrolled = currentScrollY > 12;
    setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));

    if (currentScrollY <= 100 || currentScrollY < lastScrollY.current) {
      setHidden((prev) => (prev ? false : prev));
    } else if (currentScrollY > lastScrollY.current) {
      setHidden((prev) => (!prev ? true : prev));
    }

    lastScrollY.current = currentScrollY;
  }, []);

  const onLenisScroll = useCallback((instance) => updateHeader(instance.scroll), [updateHeader]);
  const lenis = useLenis(onLenisScroll);

  useEffect(() => {
    if (lenis) return undefined;
    let frame;
    const onScroll = () => {
      if (frame !== undefined) return;
      frame = window.requestAnimationFrame(() => {
        frame = undefined;
        updateHeader(window.scrollY);
      });
    };
    updateHeader(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [lenis, updateHeader]);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
    };
  }, [open, lenis]);

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
    setHidden(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!moreOpen) return undefined;
    const closeOutside = (event) => {
      if (!moreRef.current?.contains(event.target)) setMoreOpen(false);
    };
    const closeWithEscape = (event) => {
      if (event.key === "Escape") {
        setMoreOpen(false);
        moreButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", closeWithEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", closeWithEscape);
    };
  }, [moreOpen]);

  useEffect(() => {
    if (!open) return undefined;

    const opener = menuOpenRef.current;
    const frame = window.requestAnimationFrame(() => menuCloseRef.current?.focus());
    const handleMenuKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key === "Tab" && menuRef.current) {
        const focusable = Array.from(menuRef.current.querySelectorAll(
          'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
        ));
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first) return;
        const isOutside = !menuRef.current.contains(document.activeElement);
        if (event.shiftKey && (document.activeElement === first || isOutside)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || isOutside)) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleMenuKey);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleMenuKey);
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    const desktopQuery = window.matchMedia?.("(min-width: 1024px)");
    if (!desktopQuery) return undefined;

    const closeInactiveMenu = (event) => {
      if (event.matches) setOpen(false);
      else setMoreOpen(false);
    };

    desktopQuery.addEventListener?.("change", closeInactiveMenu);
    return () => desktopQuery.removeEventListener?.("change", closeInactiveMenu);
  }, []);

  const handleNavigate = (to) => {
    if (!to) return;
    setMoreOpen(false);
    setOpen(false);
    lenis?.start();
    if (to.startsWith("/#") || to.startsWith("#")) {
      const hash = to.startsWith("/#") ? to.substring(1) : to;
      if (location.pathname !== "/" || location.hash !== hash) {
        // A changed URL is handled by Layout, including lazy anchor content.
        // Keeping the router in sync also makes the next Home click reliable.
        navigate(`/${hash}`);
      } else {
        const el = document.querySelector(hash);
        if (el) {
          if (lenis) {
            lenis.resize?.();
            lenis.scrollTo(el, {
              offset: -80,
              duration: prefersReducedMotion ? 0 : 1.2,
              immediate: prefersReducedMotion,
              force: true,
            });
          } else {
            el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
          }
        } else {
          navigate(`/${hash}`);
        }
      }
    } else if (to === location.pathname && !location.hash) {
      if (lenis) {
        lenis.resize?.();
        lenis.scrollTo(0, {
          duration: prefersReducedMotion ? 0 : 1.2,
          immediate: prefersReducedMotion,
          force: true,
        });
      } else {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
      setHidden(false);
    } else {
      navigate(to);
    }
  };

  const follow = (event, to) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    handleNavigate(to);
  };

  const menuLink = (to) => {
    const tab = translatedTabs.find((item) => item.to === to);
    return (
      <Link
        key={to}
        to={to}
        aria-current={to === currentRoute ? "page" : undefined}
        data-testid={open ? `mobile-nav-${tab.title.toLowerCase()}` : undefined}
        onClick={(event) => follow(event, to)}
      >
        {tab.title}
      </Link>
    );
  };

  const groups = menuGroups.map((group) => (
    <div key={group.pt} className="ac-nav-group">
      <span>{group[language]}</span>
      {group.routes.map(menuLink)}
    </div>
  ));
  const hideHeader = hidden && !open && !moreOpen;

  return (
    <>
      <ScrollProgress />
      <motion.header
        initial={prefersReducedMotion ? false : { y: "-30%", opacity: 0 }}
        animate={{ y: hideHeader ? "-100%" : "0%", opacity: hideHeader ? 0 : 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="ac-nav"
        data-testid="site-header"
        data-nav-hidden={hideHeader}
        data-nav-scrolled={scrolled}
        onFocusCapture={() => setHidden(false)}
      >
        <div className="ac-nav-bar">
          <Link to="/" onClick={(event) => follow(event, "/")} data-testid="brand-logo">
            <Brand name={t.BRAND.name} />
          </Link>

          <nav className="ac-nav-links" aria-label={navLabel}>
            <ExpandableTabs
              tabs={translatedTabs}
              primaryRoutes={primaryRoutes}
              className="ac-nav-primary"
              activeTab={activeIndex === -1 ? null : activeIndex}
              onChange={(index) => handleNavigate(translatedTabs[index]?.to)}
            />
            <div ref={moreRef}>
              <button
                type="button"
                className="ac-nav-more"
                aria-expanded={moreOpen}
                aria-controls={moreOpen ? moreId : undefined}
                data-active={moreActive}
                ref={moreButtonRef}
                onClick={() => setMoreOpen((value) => !value)}
              >
                {isPt ? "Mais" : "More"}
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
              {moreOpen && (
                <div className="ac-nav-panel" id={moreId} data-lenis-prevent>
                  {groups}
                </div>
              )}
            </div>
          </nav>

          <div className="ac-nav-actions">
            <button
              type="button"
              onClick={() => setLanguage(isPt ? "en" : "pt")}
              className="ac-nav-language"
              aria-label={isPt ? "Switch to English" : "Mudar para Português"}
              title={isPt ? "Switch to English" : "Mudar para Português"}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="12" cy="12" r="9.5" />
                <ellipse cx="12" cy="12" rx="4.4" ry="9.5" />
                <path d="M2.5 12h19" />
              </svg>
              <span key={language}>{language.toUpperCase()}</span>
            </button>
            <Link to="/#cta" onClick={(event) => follow(event, "/#cta")} data-testid="nav-cta" className="ac-nav-beta">
              {isPt ? "Beta público" : "Public beta"}
              <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
            </Link>
            <button
              type="button"
              ref={menuOpenRef}
              onClick={() => setOpen(true)}
              className="ac-nav-toggle"
              data-testid="menu-open"
              aria-label={isPt ? "Abrir menu" : "Open menu"}
              aria-expanded={open}
              aria-controls={open ? menuId : undefined}
            >
              <Menu size={26} aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.19 }}
            className="ac-nav-mobile"
            data-testid="mobile-menu"
            data-lenis-prevent
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-label={navLabel}
          >
            <div className="ac-nav-bar">
              <Brand name={t.BRAND.name} />
              <button
                type="button"
                onClick={() => setOpen(false)}
                ref={menuCloseRef}
                className="ac-nav-toggle"
                data-testid="menu-close"
                aria-label={isPt ? "Fechar menu" : "Close menu"}
              >
                <X size={26} aria-hidden="true" />
              </button>
            </div>
            <nav className="ac-nav-mobile-links" aria-label={navLabel}>
              <div className="ac-nav-mobile-primary">{["/", ...primaryRoutes].map(menuLink)}</div>
              {groups}
            </nav>
            <button
              type="button"
              onClick={() => handleNavigate("/#cta")}
              className="ac-nav-beta"
              data-testid="mobile-nav-cta"
            >
              {isPt ? "Falar sobre o beta" : "Ask about the beta"}
              <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;
