import { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useSmoothScroll from "./hooks/useSmoothScroll.js";
import useDocumentMeta from "./hooks/useDocumentMeta.js";
import { useSiteConfig } from "./data/siteConfig.js";

import Preloader from "./components/anim/Preloader.jsx";
import CustomCursor from "./components/anim/CustomCursor.jsx";
import ScrollProgress from "./components/anim/ScrollProgress.jsx";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import { Features, WhyBest, Clients, Stories, Statement, WhyChoose } from "./components/Sections.jsx";
import Integrations from "./components/Integrations.jsx";
import PlansTable from "./components/PlansTable.jsx";
import { CtaBanner, PlanCards, Services, AddOns } from "./components/CardGrids.jsx";
import { Blockchain } from "./components/AppSection.jsx";
import Faq from "./components/Faq.jsx";
import { Stats, DemoBanner } from "./components/Stats.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Blog from "./components/Blog.jsx";
import { Footer, FloatingChat } from "./components/Footer.jsx";

const MLMPlansPage = lazy(() => import("./components/MLMPlansPage.jsx"));
const ServicesPage = lazy(() => import("./components/ServicesPage.jsx"));
const LiveDemoPage = lazy(() => import("./components/LiveDemoPage.jsx"));
const PricingPage = lazy(() => import("./components/PricingPage.jsx"));
const IntegrationsPage = lazy(() => import("./components/IntegrationsPage.jsx"));
const FaqPage = lazy(() => import("./components/FaqPage.jsx"));
const BlogPage = lazy(() => import("./components/BlogPage.jsx"));
const ContactPage = lazy(() => import("./components/ContactPage.jsx"));
const AdminPanel = lazy(() => import("./components/AdminPanel.jsx"));
const DemoModal = lazy(() => import("./components/DemoModal.jsx"));

function RouteFallback() {
  return (
    <div style={{ minHeight: "60vh", display: "grid", placeItems: "center", color: "var(--muted)", fontWeight: 600 }}>
      Loading...
    </div>
  );
}

const ADMIN_ROUTE = "/admin-mlm";

const PAGE_PATHS = {
  home: "/",
  plans: "/mlm-plans",
  services: "/services",
  demo: "/live-demo",
  pricing: "/pricing",
  integrations: "/integrations",
  faq: "/faq",
  blog: "/blog",
  contact: "/contact",
};

function getPageFromUrl() {
  const path = window.location.pathname.replace(/\/+$/, "").toLowerCase() || "/";
  const match = Object.entries(PAGE_PATHS).find(([, p]) => p !== "/" && path.endsWith(p));
  return match ? match[0] : "home";
}

function isHiddenAdminUrl() {
  const path = window.location.pathname.replace(/\/+$/, "").toLowerCase();
  const hash = window.location.hash.replace(/\/+$/, "").toLowerCase();
  return path.endsWith(ADMIN_ROUTE) || hash === `#${ADMIN_ROUTE}` || hash === "#admin-mlm";
}

export default function App() {
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(isHiddenAdminUrl);
  const [page, setPage] = useState(getPageFromUrl);
  const cfg = useSiteConfig();
  const s = cfg.sections;
  const done = useCallback(() => setReady(true), []);
  useSmoothScroll();

  useEffect(() => {
    const syncRoute = () => {
      setIsAdmin(isHiddenAdminUrl());
      setPage(getPageFromUrl());
    };
    window.addEventListener("popstate", syncRoute);
    window.addEventListener("hashchange", syncRoute);
    return () => {
      window.removeEventListener("popstate", syncRoute);
      window.removeEventListener("hashchange", syncRoute);
    };
  }, []);

  const exitAdmin = useCallback(() => {
    window.history.pushState({}, "", "/");
    setIsAdmin(false);
  }, []);

  const scrollTopImmediate = useCallback(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  const navigate = useCallback((nextPage, hash) => {
    const targetPath = PAGE_PATHS[nextPage] || "/";
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
    }
    setPage(nextPage);
    if (!hash || hash.length <= 1 || hash === "#home") {
      scrollTopImmediate();
      requestAnimationFrame(scrollTopImmediate);
    }
    setTimeout(() => {
      ScrollTrigger.refresh();
      if (hash && hash.length > 1 && hash !== "#home") {
        const el = document.querySelector(hash);
        if (el) {
          if (window.__lenis) {
            window.__lenis.scrollTo(el, { offset: -72, duration: 1.1 });
          } else {
            el.scrollIntoView({ behavior: "smooth" });
          }
          return;
        }
      }
      scrollTopImmediate();
    }, 60);
  }, [scrollTopImmediate]);

  useDocumentMeta(page, isAdmin);

  // content mount hone ke baad ScrollTrigger positions dobara calculate karo
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => ScrollTrigger.refresh(), 800);
    return () => clearTimeout(t);
  }, [ready, page]);

  if (isAdmin) {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<RouteFallback />}>
          <AdminPanel onExit={exitAdmin} />
        </Suspense>
      </MotionConfig>
    );
  }

  return (
    // reducedMotion="user": jinke system me "reduce motion" on hai unke liye animations soft ho jaate hain
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!ready && <Preloader key="pre" onDone={done} />}</AnimatePresence>
      <CustomCursor />
      <ScrollProgress />
      <Navbar page={page} onNavigate={navigate} />
      <main>
        <Suspense fallback={<RouteFallback />}>
          {page === "plans" ? (
            <MLMPlansPage onGoHome={(hash) => navigate("home", hash)} />
          ) : page === "services" ? (
            <ServicesPage onGoHome={(hash) => navigate("home", hash)} />
          ) : page === "demo" ? (
            <LiveDemoPage onGoHome={(hash) => navigate("home", hash)} />
          ) : page === "pricing" ? (
            <PricingPage onGoHome={(hash) => navigate("home", hash)} />
          ) : page === "integrations" ? (
            <IntegrationsPage onGoHome={(hash) => navigate("home", hash)} />
          ) : page === "faq" ? (
            <FaqPage onGoHome={(hash) => navigate("home", hash)} />
          ) : page === "blog" ? (
            <BlogPage onGoHome={(hash) => navigate("home", hash)} />
          ) : page === "contact" ? (
            <ContactPage onGoHome={(hash) => navigate("home", hash)} />
          ) : (
            <>
              {s.hero !== false ? <Hero /> : <h1 className="sr-only">MLM INDIA - Best MLM Software Company in India</h1>}
              {s.features !== false && <Features />}
              {s.whyBest !== false && <WhyBest />}
              {s.clients !== false && <Clients />}
              {s.stories !== false && <Stories />}
              {s.statement !== false && <Statement />}
              {s.whyChoose !== false && <WhyChoose />}
              {s.integrations !== false && <Integrations />}
              {s.plansTable !== false && <PlansTable />}
              {s.ctaBanner !== false && <CtaBanner />}
              {s.planCards !== false && <PlanCards />}
              {s.services !== false && <Services onOpenServices={() => navigate("services")} />}
              {s.addOns !== false && <AddOns />}
              {s.blockchain !== false && <Blockchain />}
              {s.faq !== false && <Faq />}
              {s.stats !== false && <Stats />}
              {s.demoBanner !== false && <DemoBanner />}
              {s.testimonials !== false && <Testimonials />}
              {s.blog !== false && <Blog />}
            </>
          )}
        </Suspense>
      </main>
      <Footer onNavigate={navigate} />
      {s.floatingChat !== false && <FloatingChat />}
      <Suspense fallback={null}>
        <DemoModal />
      </Suspense>
    </MotionConfig>
  );
}
