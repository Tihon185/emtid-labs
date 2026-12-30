import { Component, ErrorInfo, ReactNode, useEffect, useRef, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { StudioPage } from './pages/StudioPage';
import { WorkPage } from './pages/WorkPage';
import { RoutePath } from './types/studio';
import { applyRouteSeo } from './utils/seo';

class ViewErrorBoundary extends Component<
  { children: ReactNode; onReset: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; onReset: () => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Keep page visible with fallback UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-2xl mx-auto px-6 py-32 text-center space-y-4">
          <h1 className="font-display text-3xl font-semibold text-[#F2F0EC]">
            EMTID Labs
          </h1>
          <p className="text-sm text-[#A3A3A3]">
            A view failed to render in this browser context.
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false });
              this.props.onReset();
            }}
            className="studio-button"
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/work',
  '/work/amp',
  '/work/zenith',
  '/work/detailing',
  '/capabilities',
  '/studio',
  '/contact',
  '/privacy',
  '/terms',
  '/cookies',
];

function getInitialRoute(): RoutePath {
  const hash = window.location.hash.replace(/^#/, '') as RoutePath;
  if (VALID_ROUTES.includes(hash)) return hash;
  const path = window.location.pathname as RoutePath;
  if (VALID_ROUTES.includes(path)) return path;
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(getInitialRoute);
  const [scrollProgress, setScrollProgress] = useState(0);
  const mainRef = useRef<HTMLElement | null>(null);

  const navigate = (nextRoute: RoutePath) => {
    setRoute(nextRoute);
    window.history.pushState({}, '', nextRoute);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    const onLocationChange = () => {
      const hash = window.location.hash.replace(/^#/, '') as RoutePath;
      const path = window.location.pathname as RoutePath;
      setRoute(VALID_ROUTES.includes(hash) ? hash : VALID_ROUTES.includes(path) ? path : '/');
    };
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, []);

  useEffect(() => {
    applyRouteSeo(route);
  }, [route]);

  useEffect(() => {
    let pending = false;
    const updateScroll = () => {
      pending = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    const onScroll = () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(updateScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [route]);

  useEffect(() => {
    const main = mainRef.current;
    if (!main || !('IntersectionObserver' in window)) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const targets = Array.from(main.querySelectorAll<HTMLElement>('section:not(.home-hero) > div.site-container')).filter(
      (element) => !Array.from(element.querySelectorAll<HTMLElement>('*')).some((child) => child.classList.contains('sticky'))
    );

    const sceneItems: HTMLElement[] = [];
    const sceneCards: HTMLElement[] = [];
    const sceneImages: HTMLElement[] = [];
    const sceneHeadings: HTMLElement[] = [];
    const sceneCopies: HTMLElement[] = [];
    const sceneLabels: HTMLElement[] = [];

    targets.forEach((element, sectionIndex) => {
      element.classList.add('section-reveal');
      element.style.setProperty('--reveal-delay', `${(sectionIndex % 3) * 55}ms`);

      Array.from(element.children).forEach((child, itemIndex) => {
        if (!(child instanceof HTMLElement)) return;
        child.classList.add('scene-item');
        child.style.setProperty('--scene-delay', `${itemIndex * 95}ms`);
        sceneItems.push(child);
      });

      element.querySelectorAll<HTMLElement>('article, .home-service-card, .home-process-card').forEach((card, cardIndex) => {
        card.classList.add('scene-card');
        card.style.setProperty('--scene-delay', `${(cardIndex % 8) * 78}ms`);
        sceneCards.push(card);
      });

      element.querySelectorAll<HTMLImageElement>('img:not([data-no-reveal])').forEach((image) => {
        image.classList.add('scene-image');
        sceneImages.push(image);
      });

      element.querySelectorAll<HTMLElement>('h1, h2, h3').forEach((heading, headingIndex) => {
        heading.classList.add('scene-heading');
        heading.style.setProperty('--scene-delay', `${Math.min(headingIndex, 4) * 55}ms`);
        sceneHeadings.push(heading);
      });

      element.querySelectorAll<HTMLElement>('p').forEach((copy, copyIndex) => {
        copy.classList.add('scene-copy');
        copy.style.setProperty('--scene-delay', `${Math.min(copyIndex, 5) * 45}ms`);
        sceneCopies.push(copy);
      });

      element.querySelectorAll<HTMLElement>('.eyebrow-rule').forEach((label, labelIndex) => {
        label.classList.add('scene-label');
        label.style.setProperty('--scene-delay', `${labelIndex * 50}ms`);
        sceneLabels.push(label);
      });

    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    targets.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      targets.forEach((element) => {
        element.classList.remove('section-reveal', 'is-visible');
        element.style.removeProperty('--reveal-delay');
      });
      sceneItems.forEach((item) => {
        item.classList.remove('scene-item');
        item.style.removeProperty('--scene-delay');
      });
      sceneCards.forEach((card) => {
        card.classList.remove('scene-card');
        card.style.removeProperty('--scene-delay');
      });
      sceneImages.forEach((image) => image.classList.remove('scene-image'));
      sceneHeadings.forEach((heading) => {
        heading.classList.remove('scene-heading');
        heading.style.removeProperty('--scene-delay');
      });
      sceneCopies.forEach((copy) => {
        copy.classList.remove('scene-copy');
        copy.style.removeProperty('--scene-delay');
      });
      sceneLabels.forEach((label) => {
        label.classList.remove('scene-label');
        label.style.removeProperty('--scene-delay');
      });
    };
  }, [route]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] relative flex flex-col">
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[2px] z-[60] bg-[#FFB7C5] pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      />

      <div
        aria-hidden="true"
        className="studio-grain fixed inset-0 pointer-events-none z-40 opacity-[0.025]"
      />

      <Navbar currentRoute={route} onNavigate={navigate} />

      <main ref={mainRef} className="flex-1">
        <ViewErrorBoundary onReset={() => navigate('/')}>
          <div key={route} className="route-scene">
            {route === '/' && <HomePage onNavigate={navigate} />}
            {route === '/work' && <WorkPage onNavigate={navigate} />}
            {route === '/work/amp' && <ProductDetailPage productId="amp" onNavigate={navigate} />}
            {route === '/work/zenith' && <ProductDetailPage productId="zenith" onNavigate={navigate} />}
            {route === '/work/detailing' && <ProductDetailPage productId="detailing" onNavigate={navigate} />}
            {route === '/capabilities' && <CapabilitiesPage onNavigate={navigate} />}
            {route === '/studio' && <StudioPage onNavigate={navigate} />}
            {route === '/contact' && <ContactPage />}
            {route === '/privacy' && <LegalPage kind="privacy" onNavigate={navigate} />}
            {route === '/terms' && <LegalPage kind="terms" onNavigate={navigate} />}
            {route === '/cookies' && <LegalPage kind="cookies" onNavigate={navigate} />}
          </div>
        </ViewErrorBoundary>
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
