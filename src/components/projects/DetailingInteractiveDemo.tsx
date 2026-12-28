import React, { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowRight, Check, ChevronLeft, ChevronRight, CircleHelp } from 'lucide-react';

type Language = 'en' | 'pl' | 'ru';
type VehicleClass = 'S' | 'M' | 'L' | 'XL' | 'V';
type Condition = 'light' | 'medium' | 'heavy' | 'unsure';

const VEHICLE_MULTIPLIERS: Record<VehicleClass, number> = {
  S: 1.0,
  M: 1.15,
  L: 1.3,
  XL: 1.48,
  V: 1.65,
};

type Price = { min: number; max: number } | null;

const VEHICLES: { id: VehicleClass; label: Record<Language, string>; note: Record<Language, string> }[] = [
  { id: 'S', label: { en: 'S / Compact', pl: 'S / Kompakt', ru: 'S / Компакт' }, note: { en: 'Golf · A3 · 911', pl: 'Golf · A3 · 911', ru: 'Golf · A3 · 911' } },
  { id: 'M', label: { en: 'M / Mid-size', pl: 'M / Średni', ru: 'M / Средний' }, note: { en: '3 / 5 Series · A6', pl: 'Seria 3 / 5 · A6', ru: '3 / 5 Series · A6' } },
  { id: 'L', label: { en: 'L / Crossover', pl: 'L / Crossover', ru: 'L / Кроссовер' }, note: { en: 'X5 · Macan · Model Y', pl: 'X5 · Macan · Model Y', ru: 'X5 · Macan · Model Y' } },
  { id: 'XL', label: { en: 'XL / Full-size SUV', pl: 'XL / Duży SUV', ru: 'XL / Большой SUV' }, note: { en: 'G-Class · Range Rover', pl: 'Klasa G · Range Rover', ru: 'G-Class · Range Rover' } },
  { id: 'V', label: { en: 'V / Van', pl: 'V / Van', ru: 'V / Фургон' }, note: { en: 'Commercial vehicles', pl: 'Auta dostawcze', ru: 'Коммерческий транспорт' } },
];

const CONDITIONS: { id: Condition; label: Record<Language, string>; add: Price; inspection: boolean }[] = [
  { id: 'light', label: { en: 'Light wear / new', pl: 'Lekkie / nowe auto', ru: 'Лёгкое / новое авто' }, add: { min: 0, max: 0 }, inspection: false },
  { id: 'medium', label: { en: 'Moderate wear / swirls', pl: 'Średnie / swirle', ru: 'Среднее / паутинка' }, add: { min: 350, max: 550 }, inspection: false },
  { id: 'heavy', label: { en: 'Heavy defects / soil', pl: 'Mocne ślady / zabrudzenia', ru: 'Сильные дефекты / загрязнения' }, add: { min: 750, max: 1250 }, inspection: true },
  { id: 'unsure', label: { en: "I'm not sure", pl: 'Nie wiem', ru: 'Не уверен' }, add: { min: 0, max: 0 }, inspection: true },
];

const SERVICES = [
  {
    id: 'paint',
    group: 'exterior',
    image: '/assets/detailing/paint-correction.webp',
    title: { en: 'Paint correction', pl: 'Korekta lakieru', ru: 'Коррекция ЛКП' },
    desc: { en: 'One-Step gloss refresh or multi-stage correction after paint-depth readings.', pl: 'Odświeżenie One-Step lub wieloetapowa korekta po pomiarze lakieru.', ru: 'Полировка One-Step или многоэтапная коррекция после замера ЛКП.' },
    duration: { en: '1–3 days', pl: '1–3 dni', ru: '1–3 дня' },
    rates: { S: { min: 750, max: 1350 }, M: { min: 900, max: 1650 }, L: { min: 1100, max: 1950 }, XL: { min: 1350, max: 2350 }, V: null } as Record<VehicleClass, Price>,
    from: false,
  },
  {
    id: 'ppf',
    group: 'protection',
    image: '/assets/detailing/ppf-installation.webp',
    title: { en: 'PPF protection film', pl: 'Folia ochronna PPF', ru: 'Защитная плёнка PPF' },
    desc: { en: 'Self-healing polyurethane film for front risk zones or a wider coverage package.', pl: 'Samoregenerująca folia poliuretanowa na newralgiczne strefy lub całe nadwozie.', ru: 'Самовосстанавливающаяся полиуретановая плёнка для передних зон или всего кузова.' },
    duration: { en: '2–5 days', pl: '2–5 dni', ru: '2–5 дней' },
    rates: { S: { min: 3200, max: 3200 }, M: { min: 3800, max: 3800 }, L: { min: 4500, max: 4500 }, XL: { min: 5400, max: 5400 }, V: null } as Record<VehicleClass, Price>,
    from: true,
  },
  {
    id: 'ceramic',
    group: 'protection',
    image: '/assets/detailing/ceramic-coating.webp',
    title: { en: 'Ceramic coating', pl: 'Powłoka ceramiczna', ru: 'Керамическое покрытие' },
    desc: { en: 'Hydrophobic protection, deeper gloss and easier routine washing.', pl: 'Efekt hydrofobowy, głębia połysku i łatwiejsze codzienne mycie.', ru: 'Гидрофобная защита, глубокий блеск и более простая мойка.' },
    duration: { en: '1–2 days', pl: '1–2 dni', ru: '1–2 дня' },
    rates: { S: { min: 1100, max: 2600 }, M: { min: 1300, max: 3100 }, L: { min: 1600, max: 3600 }, XL: { min: 1900, max: 4200 }, V: { min: 2200, max: 4800 } } as Record<VehicleClass, Price>,
    from: false,
  },
  {
    id: 'interior',
    group: 'interior',
    image: '/assets/detailing/interior-detailing.webp',
    title: { en: 'Interior detailing', pl: 'Detailing wnętrza', ru: 'Детейлинг салона' },
    desc: { en: 'Deep vacuuming, fabric extraction or careful leather and Alcantara cleaning.', pl: 'Dokładne odkurzanie, pranie tapicerki lub czyszczenie skóry i Alcantary.', ru: 'Глубокая уборка, экстракторная чистка или уход за кожей и алькантарой.' },
    duration: { en: 'Usually 1 day', pl: 'Zwykle 1 dzień', ru: 'Обычно 1 день' },
    rates: { S: { min: 450, max: 850 }, M: { min: 550, max: 980 }, L: { min: 650, max: 1150 }, XL: { min: 780, max: 1350 }, V: { min: 950, max: 1650 } } as Record<VehicleClass, Price>,
    from: false,
  },
  {
    id: 'sale',
    group: 'complex',
    image: '/assets/detailing/hero-workshop.webp',
    title: { en: 'New car & pre-sale prep', pl: 'Nowe auto / przygotowanie do sprzedaży', ru: 'Новое авто / подготовка к продаже' },
    desc: { en: 'A tailored exterior and interior checklist with a written scope after photo review or inspection.', pl: 'Indywidualny zakres prac dla nadwozia i wnętrza, potwierdzany po zdjęciach lub oględzinach.', ru: 'Индивидуальный план работ по кузову и салону после оценки фото или осмотра.' },
    duration: { en: '1–3 days', pl: '1–3 dni', ru: '1–3 дня' },
    rates: { S: null, M: null, L: null, XL: null, V: null } as Record<VehicleClass, Price>,
    from: false,
  },
  {
    id: 'zones',
    group: 'protection',
    image: '/assets/detailing/ppf-installation.webp',
    title: { en: 'Glass, wheels & trim', pl: 'Szyby, felgi i plastiki', ru: 'Стёкла, диски и пластик' },
    desc: { en: 'A practical add-on package with hydrophobic exterior glass, wheel-face sealant and UV trim dressing.', pl: 'Pakiet dodatkowy: hydrofobowa ochrona szyb, zabezpieczenie frontów felg i dressing UV na plastiki.', ru: 'Дополнительная защита стёкол, лицевой части дисков и внешнего пластика от UV.' },
    duration: { en: '3–5 hours', pl: '3–5 godz.', ru: '3–5 часов' },
    rates: { S: { min: 550, max: 550 }, M: { min: 650, max: 650 }, L: { min: 750, max: 750 }, XL: { min: 880, max: 880 }, V: { min: 980, max: 980 } } as Record<VehicleClass, Price>,
    from: false,
  },
] as const;

const ADDONS = [
  { id: 'glass', title: { en: 'Hydrophobic glass coating', pl: 'Powłoka hydrofobowa na szyby', ru: 'Гидрофобное покрытие стёкол' }, price: 290 },
  { id: 'ozone', title: { en: 'Cabin & A/C ozone treatment', pl: 'Ozonowanie wnętrza i klimatyzacji', ru: 'Озонирование салона и кондиционера' }, price: 150 },
];

const COPY = {
  en: {
    strap: 'DETAILING / WARSAW',
    heroTitle: 'Mirror gloss. Armor where roads hit.',
    heroText: 'Paint correction, PPF film and long-term surface protection — explained before you book.',
    services: 'Choose the right treatment',
    servicesText: 'A clear service scope helps you understand what your car needs and what the price covers.',
    results: 'Proof under inspection light.',
    resultsText: 'Move the slider to compare the surface before and after the correction example.',
    before: 'Before',
    after: 'After',
    estimator: 'Build your estimate',
    estimatorText: 'Choose your vehicle, paint condition and the services you want to explore.',
    vehicle: '01 / Vehicle class',
    condition: '02 / Current condition',
    treatment: '03 / Select services',
    addons: 'Optional add-ons',
    summary: 'Your preliminary estimate',
    choose: 'Select at least one service to calculate a range.',
    inspect: 'Inspection required',
    from: 'From',
    estimateRange: 'Estimated range',
    dragCompare: 'Drag to compare',
    chooseService: 'Select a service card to add or remove it from the estimate below. Prices change with the selected vehicle class.',
    preview: 'Preview enquiry',
    previewReady: 'Demo enquiry prepared',
    sandbox: 'This is a portfolio sandbox. No enquiry is sent and no appointment is booked.',
    calculationNote: 'Illustrative starting estimate in PLN. Final scope and price are confirmed after photo review or an in-studio inspection.',
    navServices: 'Services',
    navResults: 'Results',
    navEstimate: 'Estimate',
    language: 'Language',
  },
  pl: {
    strap: 'DETAILING / WARSZAWA',
    heroTitle: 'Lustrzany połysk. Ochrona w trasie.',
    heroText: 'Korekta lakieru, folia PPF i długotrwała ochrona — z jasnym zakresem przed rezerwacją.',
    services: 'Wybierz odpowiednią usługę',
    servicesText: 'Jasny zakres usług pomaga określić potrzeby auta i wyjaśnia, co obejmuje cena.',
    results: 'Efekt pod światłem inspekcyjnym.',
    resultsText: 'Przesuń suwak, aby porównać powierzchnię przed i po korekcie.',
    before: 'Przed',
    after: 'Po',
    estimator: 'Zbuduj wycenę',
    estimatorText: 'Wybierz klasę auta, stan lakieru i interesujące Cię usługi.',
    vehicle: '01 / Klasa auta',
    condition: '02 / Aktualny stan',
    treatment: '03 / Wybierz usługi',
    addons: 'Opcje dodatkowe',
    summary: 'Wstępna wycena',
    choose: 'Wybierz co najmniej jedną usługę, aby obliczyć zakres ceny.',
    inspect: 'Wymaga oględzin',
    from: 'Od',
    estimateRange: 'Szacowany zakres',
    dragCompare: 'Przeciągnij, aby porównać',
    chooseService: 'Wybierz kartę usługi, aby dodać ją do wyceny lub ją usunąć. Ceny zmieniają się wraz z klasą auta.',
    preview: 'Podgląd zapytania',
    previewReady: 'Zapytanie demonstracyjne gotowe',
    sandbox: 'To wersja demonstracyjna portfolio. Zapytanie nie zostanie wysłane i termin nie zostanie zarezerwowany.',
    calculationNote: 'Orientacyjna wycena w PLN. Ostateczny zakres i cena są potwierdzane po ocenie zdjęć lub oględzinach w studiu.',
    navServices: 'Usługi',
    navResults: 'Efekty',
    navEstimate: 'Wycena',
    language: 'Język',
  },
  ru: {
    strap: 'DETAILING / ВАРШАВА',
    heroTitle: 'Зеркальный блеск. Защита на дорогах.',
    heroText: 'Коррекция ЛКП, плёнка PPF и долговременная защита — с понятным объёмом работ до записи.',
    services: 'Выберите подходящую услугу',
    servicesText: 'Понятный состав услуг помогает определить, что нужно автомобилю и что входит в стоимость.',
    results: 'Результат под инспекционным светом.',
    resultsText: 'Переместите ползунок, чтобы сравнить пример поверхности до и после коррекции.',
    before: 'До',
    after: 'После',
    estimator: 'Соберите смету',
    estimatorText: 'Выберите класс автомобиля, состояние ЛКП и интересующие услуги.',
    vehicle: '01 / Класс автомобиля',
    condition: '02 / Текущее состояние',
    treatment: '03 / Выберите услуги',
    addons: 'Дополнительные опции',
    summary: 'Предварительная смета',
    choose: 'Выберите хотя бы одну услугу, чтобы рассчитать диапазон.',
    inspect: 'Нужен осмотр',
    from: 'От',
    estimateRange: 'Предварительный диапазон',
    dragCompare: 'Переместите, чтобы сравнить',
    chooseService: 'Нажимайте на карточки услуг, чтобы добавлять их в смету или убирать. Стоимость зависит от класса автомобиля.',
    preview: 'Предпросмотр заявки',
    previewReady: 'Демо-заявка подготовлена',
    sandbox: 'Это демо для портфолио. Заявка не отправляется, запись не создаётся.',
    calculationNote: 'Ориентировочная смета в PLN. Финальный объём и цена подтверждаются после оценки фото или осмотра в студии.',
    navServices: 'Услуги',
    navResults: 'Результаты',
    navEstimate: 'Смета',
    language: 'Язык',
  },
};

const money = (value: number, language: Language) =>
  `${Math.round(value / 10) * 10}`.replace(/\B(?=(\d{3})+(?!\d))/g, language === 'pl' ? ' ' : ',') + ' zł';

export const DetailingInteractiveDemo: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [vehicle, setVehicle] = useState<VehicleClass>('M');
  const [condition, setCondition] = useState<Condition>('medium');
  const [selectedServices, setSelectedServices] = useState<string[]>(['paint', 'ceramic']);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [split, setSplit] = useState(50);
  const [previewOpen, setPreviewOpen] = useState(false);
  const t = COPY[language];

  const quote = useMemo(() => {
    if (selectedServices.length === 0) return null;
    const picked = SERVICES.filter((service) => selectedServices.includes(service.id));
    const hasMissingTariff = picked.some((service) => !service.rates[vehicle]);
    if (hasMissingTariff) return { inspection: true, min: 0, max: 0, from: false, range: false };

    const conditionRule = CONDITIONS.find((item) => item.id === condition)!;
    const classMultiplier = VEHICLE_MULTIPLIERS[vehicle];
    const rawConditionMin = conditionRule.add?.min ?? 0;
    const rawConditionMax = conditionRule.add?.max ?? 0;
    let min = Math.round((rawConditionMin * classMultiplier) / 10) * 10;
    let max = Math.round((rawConditionMax * classMultiplier) / 10) * 10;
    for (const service of picked) {
      const rate = service.rates[vehicle]!;
      min += rate.min;
      max += rate.max;
    }
    for (const addon of ADDONS.filter((item) => selectedAddons.includes(item.id))) {
      min += addon.price;
      max += addon.price;
    }

    const range = max > min;
    return {
      inspection: false,
      min,
      max,
      range,
      from: conditionRule.inspection || (!range && picked.some((service) => service.from)),
    };
  }, [selectedServices, selectedAddons, vehicle, condition]);

  const toggleService = (id: string) => {
    setSelectedServices((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    setPreviewOpen(false);
  };
  const toggleAddon = (id: string) => {
    setSelectedAddons((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    setPreviewOpen(false);
  };

  return (
    <section className="detailing-demo-section border-t border-[#262626] bg-[#08090A] py-20 sm:py-28">
      <div className="site-container">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow-rule">04 — Interactive website preview</span>
            <h2 className="mt-4 max-w-[820px] font-display text-[clamp(38px,5.8vw,72px)] font-medium leading-[0.93] tracking-[-0.065em] text-[#EDEDED]">
              Explore the experience.
            </h2>
          </div>
          <p className="max-w-[390px] text-[12px] leading-[1.85] text-[#929292]">
            Try the customer journey: compare a result, switch the language and build a preliminary estimate using the project's pricing rules.
          </p>
        </div>

        <div className="detailing-demo-window overflow-hidden border border-white/10 bg-[#060607] shadow-[0_35px_110px_rgba(0,0,0,.42)]">
          <header className="detailing-demo-header flex flex-col gap-4 border-b border-white/10 bg-[#0A0B0D] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="detailing-demo-brand-mark">T</span>
                <span className="font-display text-[13px] font-extrabold uppercase tracking-[0.02em] text-white">TWins <span className="text-[#F0161D]">Detailing</span></span>
              </div>
              <span className="font-mono text-[8px] uppercase tracking-[0.13em] text-[#858A91] sm:hidden">Warsaw · Poland</span>
            </div>
            <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[8px] uppercase tracking-[0.14em] text-[#A7ACB3] sm:gap-x-6">
              <a href="#detailing-demo-services" className="transition-colors hover:text-white">{t.navServices}</a>
              <a href="#detailing-demo-results" className="transition-colors hover:text-white">{t.navResults}</a>
              <a href="#detailing-demo-estimator" className="transition-colors hover:text-white">{t.navEstimate}</a>
            </nav>
            <div className="flex items-center gap-1 self-start rounded-sm border border-white/10 p-1 sm:self-auto">
              {(['en', 'pl', 'ru'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={language === item}
                  onClick={() => setLanguage(item)}
                  className={`min-h-8 min-w-9 px-2 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors ${language === item ? 'bg-[#F0161D] text-white' : 'text-[#878D94] hover:text-white'}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </header>

          <section className="detailing-demo-hero relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden border-b border-white/10 sm:min-h-[470px]">
            <img src="/assets/detailing/hero-workshop.webp" alt="Car inside a detailing studio" className="absolute inset-0 -z-20 h-full w-full object-cover" loading="lazy" decoding="async"/>
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,6,7,.94)_0%,rgba(5,6,7,.67)_55%,rgba(5,6,7,.16)_100%),linear-gradient(0deg,rgba(5,6,7,.94)_0%,transparent_76%)]"/>
            <div className="relative z-10 max-w-[900px] p-6 sm:p-10 lg:p-12">
              <span className="mb-4 inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.2em] text-[#FF666B] sm:text-[9px]">
                <span className="h-px w-8 bg-[#F0161D]"/>
                {t.strap}
              </span>
              <h3 className="font-display text-[clamp(34px,6.3vw,76px)] font-black uppercase leading-[.86] tracking-[-.065em] text-white">
                {language === 'en' ? <>MIRROR GLOSS.<br/>ARMOR WHERE<br/>ROADS HIT.</> : language === 'pl' ? <>LUSTRZANY POŁYSK.<br/>OCHRONA PRZED<br/>DROGĄ.</> : <>ЗЕРКАЛЬНЫЙ БЛЕСК.<br/>ЗАЩИТА ОТ<br/>ДОРОГИ.</>}
              </h3>
              <p className="mt-5 max-w-[470px] text-[11px] leading-[1.8] text-white/70 sm:text-[12px]">{t.heroText}</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a href="#detailing-demo-estimator" className="detailing-demo-cta">{t.navEstimate}<ArrowDownRight className="h-3.5 w-3.5"/></a>
                <a href="#detailing-demo-services" className="detailing-demo-ghost">{t.navServices}<ChevronRight className="h-3.5 w-3.5"/></a>
              </div>
            </div>
            <div className="absolute right-5 top-5 hidden font-mono text-[8px] uppercase tracking-[0.16em] text-white/60 sm:block">Independent detailing studio · Warsaw</div>
          </section>

          <section id="detailing-demo-services" className="scroll-mt-24 border-b border-white/10 bg-[#0B0C0E] px-5 py-12 sm:px-8 sm:py-16">
            <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-[1fr_.7fr] md:items-end">
              <div>
                <span className="font-mono text-[8px] uppercase tracking-[0.17em] text-[#F0161D]">01 / Services</span>
                <h3 className="mt-3 max-w-[620px] font-display text-[clamp(28px,4vw,48px)] font-extrabold uppercase leading-[.94] tracking-[-.05em] text-white">{t.services}</h3>
              </div>
              <p className="max-w-[430px] text-[11px] leading-[1.8] text-[#8F969E]">{t.servicesText}</p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {SERVICES.map((service, index) => {
                const rate = service.rates[vehicle];
                const isSelected = selectedServices.includes(service.id);
                const rateLabel = rate
                  ? service.from ? `${t.from} ${money(rate.min, language)}` : rate.min === rate.max ? money(rate.min, language) : `${money(rate.min, language)} – ${money(rate.max, language)}`
                  : t.inspect;
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleService(service.id)}
                    className={`detailing-service-tile group overflow-hidden border text-left transition-all duration-300 ${isSelected ? 'border-[#F0161D] bg-[#131315]' : 'border-white/10 bg-[#090A0C] hover:border-white/30'}`}
                  >
                    <div className="relative aspect-[1.34] overflow-hidden">
                      <img src={service.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]" loading="lazy" decoding="async"/>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent"/>
                      <span className="absolute left-3 top-3 font-mono text-[8px] uppercase tracking-[0.16em] text-white/75">0{index+1} / {service.group}</span>
                      <span className={`absolute right-3 top-3 grid h-6 w-6 place-items-center border ${isSelected ? 'border-[#F0161D] bg-[#F0161D] text-white' : 'border-white/50 bg-black/40 text-transparent'}`}><Check className="h-3.5 w-3.5"/></span>
                    </div>
                    <div className="p-4 sm:p-5">
                      <h4 className="font-display text-[18px] font-bold uppercase leading-[.98] tracking-[-.025em] text-white">{service.title[language]}</h4>
                      <p className="mt-2 min-h-[62px] text-[10px] leading-[1.7] text-[#9299A1]">{service.desc[language]}</p>
                      <div className="mt-4 flex items-end justify-between gap-2 border-t border-white/10 pt-3">
                        <span className="font-mono text-[7px] uppercase tracking-[.13em] text-[#858B93]">{service.duration[language]}</span>
                        <span className="text-right font-mono text-[10px] font-semibold tabular-nums text-white">{rateLabel}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-[9px] leading-[1.7] text-[#777E86]">{t.chooseService}</p>
          </section>

          <section id="detailing-demo-results" className="scroll-mt-24 border-b border-white/10 bg-[#070809] px-5 py-12 sm:px-8 sm:py-16">
            <div className="mb-7 grid grid-cols-1 gap-4 lg:grid-cols-[.8fr_1fr] lg:items-end">
              <div>
                <span className="font-mono text-[8px] uppercase tracking-[0.17em] text-[#F0161D]">02 / Finish examples</span>
                <h3 className="mt-3 max-w-[560px] font-display text-[clamp(28px,4vw,48px)] font-extrabold uppercase leading-[.94] tracking-[-.05em] text-white">{t.results}</h3>
              </div>
              <p className="max-w-[420px] text-[11px] leading-[1.8] text-[#9299A1]">{t.resultsText}</p>
            </div>
            <div className="detailing-before-after relative isolate aspect-[16/10] w-full overflow-hidden border border-white/15 bg-[#151515] sm:aspect-[2.05]">
              <img src="/assets/detailing/before-swirls.webp" alt="Paint surface before correction" className="absolute inset-0 h-full w-full object-cover" loading="lazy" decoding="async"/>
              <img src="/assets/detailing/after-mirror-finish.webp" alt="Paint surface after mirror finish correction" className="absolute inset-0 h-full w-full object-cover" style={{clipPath:`inset(0 0 0 ${split}%)`}} loading="lazy" decoding="async"/>
              <div className="absolute inset-y-0 z-10 w-px bg-white shadow-[0_0_16px_rgba(255,255,255,.7)]" style={{left:`${split}%`}}>
                <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-black/75 text-white"><span className="flex items-center gap-0.5"><ChevronLeft className="h-3.5 w-3.5"/><ChevronRight className="h-3.5 w-3.5"/></span></span>
              </div>
              <span className="absolute left-3 top-3 z-20 border border-white/25 bg-black/60 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.13em] text-white">{t.before}</span>
              <span className="absolute right-3 top-3 z-20 border border-white/25 bg-black/60 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.13em] text-white">{t.after}</span>
              <input
                type="range"
                min="8"
                max="92"
                value={split}
                aria-label="Compare paint before and after correction"
                onChange={(event) => setSplit(Number(event.target.value))}
                className="detailing-before-after__range absolute inset-x-0 bottom-3 z-30 mx-auto w-[min(84%,520px)] cursor-ew-resize accent-[#F0161D]"
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-4 font-mono text-[8px] uppercase tracking-[0.14em] text-[#777E86]">
              <span>{t.before} / {Math.round(split)}%</span>
              <span>{t.dragCompare}</span>
              <span>{t.after} / {100-Math.round(split)}%</span>
            </div>
            <p className="mt-5 max-w-[760px] text-[9px] leading-[1.75] text-[#71777E]">The image pair is a visual example from the project's case gallery. The source content labels the BMW M3 correction as a demo case, not a verified customer result.</p>
          </section>

          <section id="detailing-demo-estimator" className="scroll-mt-24 bg-[#F1F0EC] px-5 py-12 text-[#111317] sm:px-8 sm:py-16">
            <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-[1fr_.72fr] md:items-end">
              <div>
                <span className="font-mono text-[8px] uppercase tracking-[0.17em] text-[#D41118]">03 / Interactive estimator</span>
                <h3 className="mt-3 max-w-[600px] font-display text-[clamp(30px,4.4vw,52px)] font-extrabold uppercase leading-[.92] tracking-[-.05em] text-[#111317]">{t.estimator}</h3>
              </div>
              <p className="max-w-[420px] text-[11px] leading-[1.8] text-[#60656D]">{t.estimatorText}</p>
            </div>

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_.76fr]">
              <div className="space-y-5">
                <div className="border border-[#D2D1CB] bg-white p-4 sm:p-5">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[#61666D]"><span className="text-[#D41118]">{t.vehicle}</span></div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                    {VEHICLES.map((item) => (
                      <button key={item.id} type="button" aria-pressed={vehicle===item.id} onClick={() => {setVehicle(item.id);setPreviewOpen(false);}} className={`min-h-[66px] border px-2 py-2 text-left transition-colors ${vehicle===item.id ? 'border-[#D41118] bg-[#FFF1F1]' : 'border-[#E0DFDA] bg-white hover:border-[#999999]'}`}>
                        <span className={`block font-display text-[20px] font-extrabold leading-none ${vehicle===item.id?'text-[#D41118]':'text-[#191C21]'}`}>{item.id}</span>
                        <span className="mt-1 block text-[8px] font-semibold text-[#41464D]">{item.label[language].split('/')[1] ?? item.label[language]}</span>
                        <span className="mt-0.5 block text-[7px] text-[#888D93]">{item.note[language]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border border-[#D2D1CB] bg-white p-4 sm:p-5">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[#61666D]"><span className="text-[#D41118]">{t.condition}</span></div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {CONDITIONS.map((item) => (
                      <button key={item.id} type="button" aria-pressed={condition===item.id} onClick={() => {setCondition(item.id);setPreviewOpen(false);}} className={`flex min-h-[44px] items-center justify-between gap-3 border px-3 py-3 text-left text-[10px] font-semibold transition-colors ${condition===item.id?'border-[#D41118] bg-[#FFF1F1] text-[#171A1F]':'border-[#E0DFDA] text-[#565C64] hover:border-[#999999]'}`}>
                        <span>{item.label[language]}</span>
                        {condition===item.id && <Check className="h-3.5 w-3.5 shrink-0 text-[#D41118]"/>}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border border-[#D2D1CB] bg-white p-4 sm:p-5">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[#61666D]"><span className="text-[#D41118]">{t.addons}</span></div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {ADDONS.map((item) => (
                      <button key={item.id} type="button" aria-pressed={selectedAddons.includes(item.id)} onClick={() => toggleAddon(item.id)} className={`flex min-h-[46px] items-center justify-between gap-3 border px-3 py-3 text-left transition-colors ${selectedAddons.includes(item.id)?'border-[#D41118] bg-[#FFF1F1]':'border-[#E0DFDA] hover:border-[#999999]'}`}>
                        <span className="text-[9px] font-semibold text-[#454A51]">{item.title[language]}</span>
                        <span className="whitespace-nowrap font-mono text-[9px] text-[#16191E]">{money(item.price, language)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="detailing-estimate-card flex flex-col justify-between bg-[#0D0E10] p-5 text-white sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#9BA1A8]">{t.summary}</span>
                    <span className="font-mono text-[8px] text-[#F0161D]">PLN / {vehicle}</span>
                  </div>
                  <div className="mt-7">
                    {quote ? quote.inspection ? (
                      <div className="font-display text-[clamp(30px,4vw,44px)] font-extrabold uppercase leading-[.94] tracking-[-.05em] text-white">{t.inspect}</div>
                    ) : (
                      <>
                        <div className="font-mono text-[8px] uppercase tracking-[.14em] text-[#9399A1]">{quote.from?t.from:t.estimateRange}</div>
                        <div className="mt-2 font-display text-[clamp(34px,5vw,58px)] font-extrabold leading-none tracking-[-.06em] text-white tabular-nums">
                          {quote.from ? money(quote.min, language) : quote.range ? `${money(quote.min, language)} – ${money(quote.max, language)}` : money(quote.min, language)}
                        </div>
                      </>
                    ) : (
                      <div className="max-w-[220px] font-display text-2xl font-bold leading-[1.02] text-white">{t.choose}</div>
                    )}
                  </div>
                  <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                    {SERVICES.filter((item)=>selectedServices.includes(item.id)).map((item)=>(
                      <div key={item.id} className="flex items-start justify-between gap-3 text-[9px]">
                        <span className="text-[#C4C9CE]">{item.title[language]}</span>
                        <span className="whitespace-nowrap font-mono text-[#F0F0F0]">{item.rates[vehicle] ? money(item.rates[vehicle]!.min, language) : t.inspect}</span>
                      </div>
                    ))}
                    {ADDONS.filter((item)=>selectedAddons.includes(item.id)).map((item)=>(
                      <div key={item.id} className="flex items-start justify-between gap-3 text-[9px]">
                        <span className="text-[#AEB4BB]">{item.title[language]}</span>
                        <span className="whitespace-nowrap font-mono text-[#F0F0F0]">{money(item.price, language)}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-8">
                  <p className="mb-4 text-[9px] leading-[1.7] text-[#9299A1]">{t.calculationNote}</p>
                  <button type="button" onClick={()=>setPreviewOpen(true)} className="detailing-demo-cta w-full justify-between">{t.preview}<ArrowRight className="h-3.5 w-3.5"/></button>
                  {previewOpen && (
                    <div className="mt-3 border border-[#F0161D]/50 bg-[#F0161D]/10 p-3" role="status">
                      <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[.1em] text-white"><Check className="h-3.5 w-3.5 text-[#FF555B]"/>{t.previewReady}</div>
                      <p className="mt-2 text-[9px] leading-[1.7] text-[#CFD2D6]">{t.sandbox}</p>
                    </div>
                  )}
                </div>
              </aside>
            </div>
          </section>
        </div>

        <div className="mt-5 flex flex-wrap items-start gap-2 text-[9px] leading-[1.7] text-[#7D838A]">
          <CircleHelp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F0161D]"/>
          <span>{t.sandbox} {t.calculationNote}</span>
        </div>
      </div>
    </section>
  );
};
