import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ProductSimulator } from '../components/interactive/ProductSimulators';
import { ProductCanvas3D } from '../components/three/ProductCanvas3D';
import { AmpProjectCover } from '../components/projects/AmpProjectCover';
import { DetailingProjectCover } from '../components/projects/DetailingProjectCover';
import { DetailingInteractiveDemo } from '../components/projects/DetailingInteractiveDemo';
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

  const order: ProductId[] = ['amp', 'detailing', 'zenith'];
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
              <AmpProjectCover />
            ) : productId === 'detailing' ? (
              <DetailingProjectCover />
            ) : (
              <ProductCanvas3D productId={productId} intensity={intensity} />
            )}
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between pointer-events-none">
              <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#888888]">
                {productId === 'amp' ? 'REAL APP SCREENS · ANDROID' : productId === 'detailing' ? 'CLIENT WEBSITE · WARSAW, POLAND' : 'LIVE PROCEDURAL 3D GEOMETRY · LINKED TO STUDY BELOW'}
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
            <span className="eyebrow-rule">{productId === 'amp' ? '01 — Product overview' : productId === 'detailing' ? '01 — Client project overview' : '01 — Product architecture'}</span>
            <h2 className="font-display font-medium text-[clamp(30px,4vw,46px)] leading-[0.98] tracking-[-0.06em] text-[#EDEDED]">
              {productId === 'amp' ? 'A training record you can use while you train.' : productId === 'detailing' ? 'A clearer route from service discovery to a vehicle-aware estimate.' : `The product decisions behind ${product.name}.`}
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
                These are screens from the current closed-beta Android build. Amp brings workout logging, exercise selection, nutrition notes, training history, and progress statistics into one place.
                The figures visible in the screenshots are illustrative in-app data, not verified user outcomes or performance claims.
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
      ) : productId === 'detailing' ? (
        <DetailingInteractiveDemo />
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
            {productId === 'amp' ? 'Training context, not another dashboard.' : productId === 'detailing' ? 'Clarity from the first visit to the first estimate.' : 'Precision pillars.'}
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

      {productId === 'amp' && (
        <>
          {/* How the product works as one connected training loop */}
          <section className="py-20 sm:py-24 border-t border-[#262626] bg-[#101010]">
            <div className="site-container">
              <div className="max-w-[740px] space-y-5 mb-12">
                <span className="eyebrow-rule">04 — The training loop</span>
                <h2 className="font-display font-medium text-[clamp(34px,4.8vw,56px)] leading-[0.95] tracking-[-0.06em] text-[#EDEDED]">
                  One session.
                  <br />
                  <span className="outline-stroke">Useful context before and after.</span>
                </h2>
                <p className="text-[13px] leading-[1.85] text-[#9A9A9A]">
                  Amp connects the moments that usually sit apart: getting a workout started, recording what happened, and understanding the pattern over time.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-t border-[#303030]">
                {[
                  { n: '01', title: 'Start quickly', body: 'Open a session without having to choose a rigid template first.' },
                  { n: '02', title: 'Log the work', body: 'Find exercises by muscle group and keep the session moving as you go.' },
                  { n: '03', title: 'Keep fuel nearby', body: 'Record meals and nutrition details in the same training companion.' },
                  { n: '04', title: 'Review the pattern', body: 'Return to your diary, training volume, muscle balance, and consistency.' },
                ].map((step) => (
                  <article key={step.n} className="min-h-[190px] border-r border-b border-[#303030] p-6 sm:p-7">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#C8FF00]">{step.n} / LOOP</span>
                    <h3 className="mt-8 font-display text-[22px] tracking-[-0.04em] text-[#EDEDED]">{step.title}</h3>
                    <p className="mt-3 text-[12px] leading-[1.8] text-[#929292]">{step.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Product design system and native implementation */}
          <section className="py-20 sm:py-24 border-t border-[#262626]">
            <div className="site-container grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
              <div className="space-y-5">
                <span className="eyebrow-rule">05 — Product craft</span>
                <h2 className="font-display font-medium text-[clamp(34px,4.8vw,56px)] leading-[0.95] tracking-[-0.06em] text-[#EDEDED]">
                  Made for the gym,
                  <br />
                  <span className="outline-stroke">not for a demo.</span>
                </h2>
                <p className="text-[13px] leading-[1.85] text-[#9A9A9A]">
                  The interface uses a dark, high-contrast palette with a focused lime accent. Clear hierarchy, large touch targets, and a persistent five-part navigation keep the main areas easy to reach during a workout. Amp was shaped and built inside EMTID Labs: product scope, requirements, UX decisions, AI-assisted Android implementation, and QA stayed in one connected workflow.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {['#0A0A0A', '#1E1E1E', '#C8FF00', '#EDEDED'].map((color) => (
                    <span key={color} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-2">
                      <span className="h-4 w-4 rounded-full border border-white/20" style={{ backgroundColor: color }} />
                      <span className="font-mono text-[9px] text-[#A3A3A3]">{color}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <article className="border border-[#303030] bg-[#101010] p-6">
                  <span className="font-mono text-[9px] tracking-[0.16em] text-[#C8FF00]">PLATFORM</span>
                  <h3 className="mt-6 font-display text-2xl tracking-[-0.04em] text-[#EDEDED]">Native Android</h3>
                  <p className="mt-3 text-[12px] leading-[1.8] text-[#929292]">Built with Kotlin and Jetpack Compose for an Android-first product experience.</p>
                </article>
                <article className="border border-[#303030] bg-[#101010] p-6">
                  <span className="font-mono text-[9px] tracking-[0.16em] text-[#C8FF00]">DATA EXPERIENCE</span>
                  <h3 className="mt-6 font-display text-2xl tracking-[-0.04em] text-[#EDEDED]">Offline support</h3>
                  <p className="mt-3 text-[12px] leading-[1.8] text-[#929292]">Workout tracking is designed to remain useful even when a gym connection is unreliable.</p>
                </article>
                <article className="border border-[#303030] bg-[#101010] p-6">
                  <span className="font-mono text-[9px] tracking-[0.16em] text-[#C8FF00]">NAVIGATION</span>
                  <h3 className="mt-6 font-display text-2xl tracking-[-0.04em] text-[#EDEDED]">Five clear areas</h3>
                  <p className="mt-3 text-[12px] leading-[1.8] text-[#929292]">Home, Train, Diary, Stats, and Fuel stay one tap away through persistent navigation.</p>
                </article>
                <article className="border border-[#303030] bg-[#101010] p-6">
                  <span className="font-mono text-[9px] tracking-[0.16em] text-[#C8FF00]">VISUAL SYSTEM</span>
                  <h3 className="mt-6 font-display text-2xl tracking-[-0.04em] text-[#EDEDED]">Contrast with purpose</h3>
                  <p className="mt-3 text-[12px] leading-[1.8] text-[#929292]">Graphite surfaces separate content, while lime highlights active states and key actions.</p>
                </article>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Project-to-inquiry bridge */}
      <section className="py-20 sm:py-24 border-t border-[#262626] bg-white/[0.012]">
        <div className="site-container grid grid-cols-1 md:grid-cols-[1fr_auto] items-end gap-8">
          <div>
            <span className="eyebrow-rule">Have a similar challenge?</span>
            <h2 className="mt-5 max-w-[760px] font-display text-[clamp(34px,5vw,58px)] font-medium leading-[0.96] tracking-[-0.06em] text-[#EDEDED]">
              {productId === 'amp' ? 'Have a product idea that deserves the same care?' : productId === 'detailing' ? 'Need a clearer website for a service business?' : 'Let’s shape the right solution for your product.'}
            </h2>
            <p className="mt-5 max-w-[560px] text-[13px] leading-[1.85] text-[#999999]">
              {productId === 'amp' ? 'Tell me what you want to make easier. I’ll help shape a clear first version and work out what it takes to build it.' : productId === 'detailing' ? 'Tell me where customers get stuck today. We can map the service journey, explain the offer and decide which online interactions will make the biggest difference.' : 'Tell me about the users, the problem, and what you need to launch. We can start by clarifying the scope.'}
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
