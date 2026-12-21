import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ProductSimulator } from '../components/interactive/ProductSimulators';
import { ProductCanvas3D } from '../components/three/ProductCanvas3D';
import { PRODUCTS } from '../data/studioData';
import { ProductId, RoutePath } from '../types/studio';

interface ProductDetailPageProps {
  productId: ProductId;
  onNavigate: (route: RoutePath) => void;
}

const AMP_SCREENS = [
  {
    src: '/assets/amp/amp-home.webp',
    label: 'Home',
    detail: 'A quick start, recent activity, and a snapshot of the last seven days.',
    alt: 'Amp home screen showing quick workout start and weekly training activity.',
  },
  {
    src: '/assets/amp/amp-train.webp',
    label: 'Train',
    detail: 'Browse exercises by muscle group and start building a session.',
    alt: 'Amp training screen with exercise cards for chest, back, legs, shoulders, arms, and core.',
  },
  {
    src: '/assets/amp/amp-setup.webp',
    label: 'Workout setup',
    detail: 'Start from a suggested session or set up a workout as you go.',
    alt: 'Amp start workout screen with a suggested leg day session and workout date settings.',
  },
  {
    src: '/assets/amp/amp-fuel.webp',
    label: 'Fuel',
    detail: 'Log meals and keep calories and macros alongside training.',
    alt: 'Amp Quick Fuel screen showing meal suggestions, calories, and a food log.',
  },
  {
    src: '/assets/amp/amp-stats.webp',
    label: 'Stats',
    detail: 'Review muscle balance and see how consistently you train.',
    alt: 'Amp statistics screen showing muscle balance and a training consistency calendar.',
  },
  {
    src: '/assets/amp/amp-diary.webp',
    label: 'Workout diary',
    detail: 'Search past sessions and review total volume, sessions, and gym time.',
    alt: 'Amp workout diary showing search, recent days, training totals, and session history.',
  },
] as const;

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productId, onNavigate }) => {
  const [intensity, setIntensity] = useState(0.58);
  const product = PRODUCTS.find((p) => p.id === productId)!;

  const order: ProductId[] = ['amp', 'zenith', 'vitalis'];
  const currentIdx = order.indexOf(productId);
  const prevProduct = PRODUCTS.find((p) => p.id === order[(currentIdx + 2) % 3])!;
  const nextProduct = PRODUCTS.find((p) => p.id === order[(currentIdx + 1) % 3])!;

  return (
    <div>
      {/* Hero */}
      <section
        className="pt-36 sm:pt-40 pb-16 sm:pb-20 border-b border-[#262626]"
        style={{
          background: `radial-gradient(ellipse 55% 45% at 80% 15%, ${product.accentHex}10, transparent 72%)`,
        }}
      >
        <div className="site-container">
          <div className="flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] uppercase text-[#777777] mb-6">
            <button type="button" onClick={() => onNavigate('/')} className="hover:text-[#EDEDED] cursor-pointer">
              Home
            </button>
            <span>/</span>
            <button type="button" onClick={() => onNavigate('/work')} className="hover:text-[#EDEDED] cursor-pointer">
              Work
            </button>
            <span>/</span>
            <span className="text-[#EDEDED]">{product.name}</span>
          </div>

          <span className="eyebrow-rule">
            {product.stage} · {product.platform}
          </span>
          <h1 className="font-display font-medium text-[clamp(40px,8vw,108px)] leading-[0.89] tracking-[-0.075em] text-[#EDEDED] mt-5">
            {product.name}
            <span style={{ color: product.accentHex }}>.</span>
          </h1>
          <p className="mt-6 max-w-[580px] text-[15px] leading-[1.85] text-[#A8A8A8]">
            {product.tagline}
          </p>

          <div className="mt-10 border border-white/10 rounded-[4px] bg-[#0D0D0E] overflow-hidden h-[300px] sm:h-[410px] relative">
            {productId === 'amp' ? (
              <div className="absolute inset-0 flex items-end justify-center gap-3 px-4 pt-3 sm:gap-5 sm:px-8">
                <img
                  src="/assets/amp/amp-train.webp"
                  alt="Amp exercise library"
                  className="hidden h-[78%] max-w-[28%] -translate-y-3 rounded-t-[16px] border border-white/10 object-contain opacity-65 shadow-2xl sm:block"
                />
                <img
                  src="/assets/amp/amp-home.webp"
                  alt="Amp home screen"
                  className="h-[88%] max-w-[38%] rounded-t-[18px] border border-white/10 object-contain shadow-2xl"
                />
                <img
                  src="/assets/amp/amp-stats.webp"
                  alt="Amp training statistics"
                  className="hidden h-[78%] max-w-[28%] -translate-y-3 rounded-t-[16px] border border-white/10 object-contain opacity-65 shadow-2xl sm:block"
                />
              </div>
            ) : (
              <ProductCanvas3D productId={productId} intensity={intensity} />
            )}
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between pointer-events-none">
              <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#888888]">
                {productId === 'amp' ? 'REAL APP SCREENS · ANDROID' : 'LIVE PROCEDURAL 3D GEOMETRY · LINKED TO STUDY BELOW'}
              </span>
              <span
                className="font-mono text-[9px] tracking-[0.16em] uppercase"
                style={{ color: product.accentHex }}
              >
                {product.category}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Overview + Highlights */}
      <section className="py-20 sm:py-24">
        <div className="site-container grid grid-cols-1 lg:grid-cols-[0.65fr_1.35fr] gap-12 lg:gap-20">
          <aside className="space-y-5">
            {product.highlights.map((h) => (
              <div key={h.label} className="pt-3.5 border-t border-[#333333]">
                <span className="block font-mono text-[9px] tracking-[0.14em] uppercase text-[#777777]">
                  {h.label}
                </span>
                <strong className="block mt-2 text-[13px] font-medium text-[#E0E0E0]">
                  {h.value}
                </strong>
              </div>
            ))}
          </aside>

          <div className="max-w-[660px] space-y-6">
            <span className="eyebrow-rule">01 — Product architecture</span>
            <h2 className="font-display font-medium text-[clamp(30px,4vw,46px)] leading-[0.98] tracking-[-0.06em] text-[#EDEDED]">
              The product decisions behind {product.name}.
            </h2>
            <p className="text-[14px] leading-[1.9] text-[#AAAAAA]">{product.summary}</p>
            <div className="p-5 border-l border-[#666666] bg-white/[0.025] text-[12px] leading-[1.8] text-[#B0B0B0]">
              <strong className="block text-[#EDEDED] font-medium mb-1">What this project explores</strong>
              {product.clientProof}
            </div>
          </div>
        </div>
      </section>

      {/* Product screenshots for Amp; interactive studies for concepts. */}
      {productId === 'amp' ? (
        <section className="py-20 sm:py-24 border-t border-[#262626] bg-white/[0.012]">
          <div className="site-container">
            <div className="max-w-[720px] space-y-5 mb-12">
              <span className="eyebrow-rule">02 — Screens from the app</span>
              <h2 className="font-display font-medium text-[clamp(34px,4.8vw,56px)] leading-[0.95] tracking-[-0.06em] text-[#EDEDED]">
                A closer look at Amp.
              </h2>
              <p className="text-[13px] leading-[1.85] text-[#9A9A9A]">
                These are screens from the completed Android build. Amp brings workout logging, exercise selection, nutrition notes, training history, and progress statistics into one place.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10 sm:gap-x-8 sm:gap-y-12">
              {AMP_SCREENS.map((screen, idx) => (
                <figure key={screen.label} className="min-w-0">
                  <div className="mx-auto w-full max-w-[240px] overflow-hidden rounded-[12px] border border-white/10 bg-[#101010] shadow-[0_18px_60px_rgba(0,0,0,0.28)]">
                    <img
                      src={screen.src}
                      alt={screen.alt}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full"
                    />
                  </div>
                  <figcaption className="mx-auto mt-4 w-full max-w-[240px]">
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#C8FF00]">
                      {String(idx + 1).padStart(2, '0')} / {screen.label}
                    </span>
                    <p className="mt-2 text-[11px] leading-[1.75] text-[#929292]">
                      {screen.detail}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="py-20 sm:py-24 border-t border-[#262626] bg-white/[0.012]">
          <div className="site-container grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-12 items-center">
            <div className="space-y-5">
              <span className="eyebrow-rule">02 — Live interaction study</span>
              <h2 className="font-display font-medium text-[clamp(34px,4.8vw,56px)] leading-[0.95] tracking-[-0.06em] text-[#EDEDED]">
                Test the core
                <br />
                <span className="outline-stroke">product loop.</span>
              </h2>
              <p className="text-[13px] leading-[1.85] text-[#9A9A9A] max-w-[440px]">
                This interactive study lets you try a core interaction and see how a control can feed back into the visual state. It is a product exploration, not a released feature claim.
              </p>
              <span className="block font-mono text-[9px] tracking-[0.16em] uppercase text-[#6E6E6E]">
                INTERACTIVE STUDY · CONTROL-LED FEEDBACK
              </span>
            </div>

            <ProductSimulator productId={productId} onIntensityChange={setIntensity} />
          </div>
        </section>
      )}

      {/* Architecture Pillars */}
      <section className="py-20 sm:py-24 border-t border-[#262626]">
        <div className="site-container">
          <span className="eyebrow-rule">03 — Design decisions</span>
          <h2 className="font-display font-medium text-[clamp(34px,4.8vw,56px)] leading-[0.95] tracking-[-0.06em] text-[#EDEDED] mt-4 mb-12">
            Precision pillars.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {product.architecturePillars.map((pillar, idx) => (
              <article
                key={pillar.title}
                className="p-6 border-t border-[#3E3E3E] bg-gradient-to-b from-white/[0.025] to-transparent"
              >
                <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#777777]">
                  0{idx + 1} / PRINCIPLE
                </span>
                <h3 className="font-display text-xl font-medium tracking-[-0.04em] text-[#EDEDED] mt-7 mb-2.5">
                  {pillar.title}
                </h3>
                <p className="text-[12px] leading-[1.8] text-[#929292]">{pillar.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Project-to-inquiry bridge */}
      <section className="py-20 sm:py-24 border-t border-[#262626] bg-white/[0.012]">
        <div className="site-container grid grid-cols-1 md:grid-cols-[1fr_auto] items-end gap-8">
          <div>
            <span className="eyebrow-rule">Have a similar challenge?</span>
            <h2 className="mt-5 max-w-[760px] font-display text-[clamp(34px,5vw,58px)] font-medium leading-[0.96] tracking-[-0.06em] text-[#EDEDED]">
              Let&apos;s shape the right solution for your product.
            </h2>
            <p className="mt-5 max-w-[560px] text-[13px] leading-[1.85] text-[#999999]">
              Tell us about the users, the problem, and what you need to launch. We can start by clarifying the scope.
            </p>
          </div>
          <button type="button" onClick={() => onNavigate('/contact')} className="studio-button">
            <span>Discuss a project</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Product Navigation */}
      <section className="py-12 border-t border-[#262626]">
        <div className="site-container flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate(prevProduct.route)}
            className="inline-flex min-h-[44px] items-center gap-2 py-3 text-[12px] text-[#AAAAAA] hover:text-[#EDEDED] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{prevProduct.name}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/work')}
            className="inline-flex min-h-[44px] items-center py-3 font-mono text-[10px] tracking-[0.16em] uppercase text-[#777777] hover:text-[#FFB7C5] cursor-pointer"
          >
            ALL WORK ↗
          </button>
          <button
            type="button"
            onClick={() => onNavigate(nextProduct.route)}
            className="inline-flex items-center gap-2 text-[12px] text-[#AAAAAA] hover:text-[#EDEDED] cursor-pointer"
          >
            <span>{nextProduct.name}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
