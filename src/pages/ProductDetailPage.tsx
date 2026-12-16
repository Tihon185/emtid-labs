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
            <ProductCanvas3D productId={productId} intensity={intensity} />
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between pointer-events-none">
              <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#888888]">
                LIVE PROCEDURAL 3D GEOMETRY · LINKED TO STUDY BELOW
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

      {/* Interactive Experience Study */}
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
