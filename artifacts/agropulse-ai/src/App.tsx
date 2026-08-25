import { type ReactNode, useMemo, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import {
  Activity, AlertTriangle, ArrowUpRight, BarChart3, BellRing,
  CalendarDays, Check, ChevronRight, CircleAlert, CircleCheck, CloudRain,
  CloudSun, Download, Droplets, FlaskConical, Gauge, Info, Layers3, Leaf,
  MapPin, Menu, Printer, RotateCcw, ScanLine, Send, ShieldCheck,
  Sparkles, Sprout, TrendingUp, Wifi, Wind, X, Clock
} from 'lucide-react';
import { Link, Route, Switch, Router as WouterRouter, useLocation } from 'wouter';

const queryClient = new QueryClient();

type IconType = typeof Activity;

const navItems: { label: string; href: string; icon: IconType }[] = [
  { label: 'Field overview', href: '/', icon: BarChart3 },
  { label: 'Analyze a field', href: '/analyze', icon: ScanLine },
  { label: 'Fertilizer strategies', href: '/strategies', icon: FlaskConical },
  { label: 'Soil history', href: '/soil-history', icon: Layers3 },
  { label: 'Insights & alerts', href: '/insights', icon: BellRing },
];

const cropSignals = [
  { crop: 'Tomato · North block', status: 'On track', value: '86', detail: 'Canopy index', tone: 'green', icon: Sprout },
  { crop: 'Finger millet · East plot', status: 'Watch', value: '68', detail: 'Nitrogen signal', tone: 'amber', icon: Leaf },
  { crop: 'Beans · Kitchen garden', status: 'Stable', value: '79', detail: 'Moisture balance', tone: 'green', icon: Droplets },
];

function Mark({ large = false }: { large?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${large ? 'mb-10' : ''}`}>
      <div className="sidebar-mark" aria-hidden="true">A</div>
      <div>
        <div className="sidebar-wordmark text-[15px]">AGROPULSE<span className="text-[#b6d67b]">-AI</span></div>
        <div className="text-[9px] tracking-[.18em] text-[#8d9b9d] font-mono">FIELD INTELLIGENCE</div>
      </div>
    </div>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const current = navItems.find((item) => item.href === location)?.label ?? 'Field overview';
  return (
    <div className="app-shell flex">
      <div className={`fixed inset-0 bg-[#172329]/40 z-30 ${menuOpen ? 'block' : 'hidden'}`} onClick={() => setMenuOpen(false)} aria-hidden="true" />
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="px-5 pt-7"><Mark large /></div>
        <div className="px-3">
          <div className="nav-label px-3 mb-3">Command centre</div>
          <nav className="space-y-1" aria-label="Primary navigation">
            {navItems.map(({ label, href, icon: Icon }) => (
              <Link key={href} href={href} data-testid={`link-nav-${label.toLowerCase().replaceAll(' ', '-')}`} className={`nav-item ${location === href ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
                <Icon size={16} strokeWidth={1.8} /><span>{label}</span>
                {href === '/insights' && <span className="ml-auto text-[10px] bg-[#d69435] text-[#1b2730] rounded-full px-1.5 py-0.5 font-bold">3</span>}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-auto px-4 pb-6">
          <div className="rounded-xl border border-[#34464d] bg-[#23343b] p-4 mb-5">
            <div className="flex items-center gap-2 text-[#b6d67b] mb-2"><Wifi size={14} /><span className="text-[10px] font-mono uppercase tracking-[.08em]">Live field link</span></div>
            <div className="text-[12px] text-[#cad1c9] leading-relaxed">Signals synced from 6 sensors at 06:40 IST.</div>
            <div className="flex items-center gap-2 mt-3 text-[10px] text-[#8d9b9d] font-mono"><span className="w-1.5 h-1.5 rounded-full bg-[#b6d67b] animate-pulse" /> ALL SYSTEMS NOMINAL</div>
          </div>
          <button type="button" className="nav-item w-full" onClick={() => window.alert('Green Valley Farm is your active workspace.')} data-testid="button-open-farm-settings">
            <MapPin size={16} /><span>Green Valley Farm</span><ChevronRight size={14} className="ml-auto" />
          </button>
          <div className="text-[10px] text-[#6f8084] px-3 mt-3 font-mono">KARNATAKA · 12.96° N, 77.59° E</div>
        </div>
      </aside>
      <div className="main-wrap">
        <header className="topbar">
          <div className="flex items-center gap-3">
            <button className="mobile-menu" type="button" onClick={() => setMenuOpen(true)} aria-label="Open navigation" data-testid="button-open-navigation"><Menu size={18} /></button>
            <div className="topbar-location flex items-center gap-2 text-[12px] text-[#53645f]"><MapPin size={14} className="text-[#759b54]" /><span>Green Valley Farm</span><span className="text-[#a3aaa0]">/</span><span>{current}</span></div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono text-[#768078]"><CalendarDays size={13} /> KHARIF 2024</div>
            <button type="button" className="w-8 h-8 rounded-full bg-[#d6e3ba] text-[#3c5630] font-bold text-[12px] border border-[#b9cd98]" onClick={() => window.alert('Advisor profile: Kavya Rao')} aria-label="Open advisor profile" data-testid="button-profile">KR</button>
          </div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}

function SectionHeader({ eyebrow, title, description, action }: { eyebrow: string; title: ReactNode; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-7">
      <div><div className="eyebrow mb-2">{eyebrow}</div><h1 className="page-title">{title}</h1>{description && <p className="muted mt-3 max-w-xl text-[14px] leading-relaxed">{description}</p>}</div>
      {action}
    </div>
  );
}

function Home() {
  return (
    <div className="content page-enter">
      <SectionHeader eyebrow="Thursday · 18 July 2024 · 07:12 IST" title={<>Good morning, Kavya.<br /><span className="text-[#719c54]">The field is speaking.</span></>} description="A clear read on what Green Valley Farm needs next — before the heat arrives." action={<Link href="/analyze" className="btn-primary no-print" data-testid="link-start-analysis"><ScanLine size={16} /> Start field analysis <ChevronRight size={15} /></Link>} />

      <div className="grid-overview mb-4">
        <section className="card hero-card p-7 sm:p-8 flex flex-col justify-between page-enter stagger-1" data-testid="card-field-pulse">
          <div className="relative z-10 flex justify-between items-start">
            <div><div className="eyebrow text-[#aabd9d]">Field pulse · 06:40 sync</div><h2 className="display text-[30px] sm:text-[37px] leading-none mt-3">A measured<br />green turn.</h2></div>
            <div className="flex items-center gap-2 rounded-full bg-[#314c49] px-3 py-1.5 text-[10px] text-[#cce4a6] font-mono"><span className="w-1.5 h-1.5 rounded-full bg-[#b6d67b] animate-pulse" /> LIVE</div>
          </div>
          <div className="relative z-10 grid grid-cols-3 gap-4 mt-8">
            <div><div className="text-[10px] text-[#aabd9d] font-mono">FIELD HEALTH</div><div className="text-[27px] font-serif font-bold tracking-[-.06em] mt-1">78<span className="text-[14px] font-sans font-normal text-[#aabd9d]">/100</span></div></div>
            <div><div className="text-[10px] text-[#aabd9d] font-mono">SOIL MOISTURE</div><div className="text-[27px] font-serif font-bold tracking-[-.06em] mt-1">41<span className="text-[14px] font-sans font-normal text-[#aabd9d]">%</span></div></div>
            <div><div className="text-[10px] text-[#aabd9d] font-mono">NEXT ACTION</div><div className="text-[13px] font-semibold mt-2 text-[#cce4a6]">N top-up<br />in 4 days</div></div>
          </div>
        </section>
        <section className="card p-6 page-enter stagger-2" data-testid="card-weather">
          <div className="flex justify-between items-start"><div className="eyebrow">Microclimate</div><CloudSun size={22} className="text-[#d69435]" /></div>
          <div className="mt-7 flex items-end gap-2"><span className="stat-value">26°</span><span className="text-[12px] muted mb-1">partly cloudy</span></div>
          <div className="mt-5 text-[12px] text-[#53645f]">Bengaluru · 07:12</div>
          <div className="flex gap-4 mt-5 text-[11px] muted"><span className="flex items-center gap-1"><Droplets size={13} /> 68%</span><span className="flex items-center gap-1"><Wind size={13} /> 9 km/h</span></div>
          <div className="mt-5 pt-4 border-t border-[#e5e0d1] text-[11px] text-[#8d6a2c] flex gap-2"><AlertTriangle size={13} /> Rain window opens Saturday</div>
        </section>
        <section className="card p-6 page-enter stagger-3" data-testid="card-soil-status">
          <div className="flex justify-between items-start"><div className="eyebrow">Soil reading</div><Gauge size={21} className="text-[#719c54]" /></div>
          <div className="mt-6"><div className="text-[12px] muted">pH balance</div><div className="flex items-baseline gap-2 mt-1"><span className="stat-value">6.4</span><span className="tiny-tag tag-green">within range</span></div></div>
          <div className="mt-5"><div className="flex justify-between text-[11px] mb-2"><span className="muted">Organic carbon</span><span className="mono text-[#53645f]">0.72%</span></div><div className="progress-track"><div className="progress-fill" style={{ width: '72%' }} /></div></div>
          <Link href="/soil-history" className="inline-flex items-center gap-1 text-[11px] text-[#55743f] font-semibold mt-6" data-testid="link-soil-history-card">View seasonal history <ArrowUpRight size={13} /></Link>
        </section>
      </div>

      <div className="grid lg:grid-cols-[1.18fr_.82fr] gap-4">
        <section className="card p-6 sm:p-7" data-testid="card-crop-signals">
          <div className="flex items-start justify-between mb-3"><div><div className="eyebrow">Three crops · one read</div><h2 className="section-title mt-1">Crop signals</h2></div><Link href="/insights" className="btn-quiet text-[11px]" data-testid="link-all-signals">All signals <ArrowUpRight size={13} /></Link></div>
          {cropSignals.map(({ crop, status, value, detail, tone, icon: Icon }, i) => <div className="signal-row" key={crop} data-testid={`row-crop-${i}`}><div className="signal-icon"><Icon size={16} /></div><div className="min-w-0 flex-1"><div className="text-[13px] font-semibold truncate">{crop}</div><div className="text-[11px] muted mt-1">{detail}</div></div><div className="w-24 hidden sm:block"><div className="flex justify-between text-[10px] mono muted mb-1"><span>0</span><span>{value}</span></div><div className="progress-track"><div className="progress-fill" style={{ width: `${value}%` }} /></div></div><span className={`tiny-tag ${tone === 'amber' ? 'tag-amber' : 'tag-green'}`}>{status}</span></div>)}
        </section>
        <section className="card p-6 sm:p-7" data-testid="card-decision">
          <div className="eyebrow">Decision window</div><h2 className="section-title mt-1">One thing to do today</h2>
          <div className="mt-5 rounded-xl bg-[#edf2de] p-4 border border-[#d5e0bd]"><div className="flex gap-3"><div className="w-8 h-8 rounded-lg bg-[#c9dfa3] grid place-items-center text-[#47643b]"><Sparkles size={16} /></div><div><div className="font-semibold text-[13px]">Protect the East plot</div><p className="text-[12px] text-[#61705e] leading-relaxed mt-1">Finger millet is trending nitrogen-light. Apply a split top-up after the next irrigation.</p></div></div></div>
          <div className="flex justify-between items-center mt-5"><span className="text-[11px] muted flex items-center gap-1"><Clock size={13} /> Best window · 4 days</span><Link href="/strategies" className="text-[11px] font-bold text-[#55743f] flex items-center gap-1" data-testid="link-compare-strategies">Compare strategies <ChevronRight size={13} /></Link></div>
        </section>
      </div>
      <div className="app-footer flex justify-between"><span>AGROPULSE-AI · FIELD OS 1.4</span><span>DATA FRESHNESS 32 MIN · LOCAL DEMO</span></div>
    </div>
  );
}

type AnalysisForm = { crop: string; area: string; soil: string; target: string; moisture: number; nitrogen: number };
function Analyze() {
  const [form, setForm] = useState<AnalysisForm>({ crop: 'Finger millet', area: '3.8', soil: 'Red loam', target: 'Build yield steadily', moisture: 41, nitrogen: 34 });
  const [submitted, setSubmitted] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState('');
  const update = (key: keyof AnalysisForm, value: string | number) => setForm((prev) => ({ ...prev, [key]: value }));
  const downloadPlan = () => {
    const body = `AGROPULSE-AI FIELD PLAN\nGreen Valley Farm, Bengaluru\nCrop: ${form.crop}\nArea: ${form.area} acres\nRecommendation: Split nitrogen application, 42 kg/acre total\nGenerated: 18 July 2024`;
    const url = URL.createObjectURL(new Blob([body], { type: 'text/plain' }));
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'agropulse-field-plan.txt'; anchor.click(); URL.revokeObjectURL(url);
  };
  return (
    <div className="content page-enter">
      <SectionHeader eyebrow="Guided analysis · step 01 / 03" title={<>Read the field<br /><span className="text-[#719c54]">before feeding it.</span></>} description="Bring a few ground truths. AgroPulse will map the signals into a fertilizer strategy you can defend." />
      <div className="grid lg:grid-cols-[.74fr_1.26fr] gap-5 items-start">
        <section className="card p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-7"><div className="step-pill current">01</div><div className="h-px bg-[#cfd7b8] flex-1" /><div className="step-pill">02</div><div className="h-px bg-[#dcd8ca] flex-1" /><div className="step-pill">03</div></div>
          <div className="eyebrow mb-1">Your field</div><h2 className="section-title mb-6">Set the frame</h2>
          <form className="space-y-5" onSubmit={(event) => { event.preventDefault(); if (Number(form.area) <= 0) { setAnalysisError('Enter an area greater than zero to map this field.'); return; } setAnalysisError(''); setAnalyzing(true); window.setTimeout(() => { setSubmitted(true); setAnalyzing(false); }, 650); }} data-testid="form-field-analysis">
            <div className="field"><label htmlFor="crop">Crop in focus</label><select id="crop" value={form.crop} onChange={(e) => update('crop', e.target.value)} data-testid="select-crop"><option>Finger millet</option><option>Tomato</option><option>Beans</option><option>Maize</option></select></div>
            <div className="grid grid-cols-2 gap-3"><div className="field"><label htmlFor="area">Area (acres)</label><input id="area" type="number" min="0.1" step="0.1" value={form.area} onChange={(e) => update('area', e.target.value)} data-testid="input-area" /></div><div className="field"><label htmlFor="soil">Soil family</label><select id="soil" value={form.soil} onChange={(e) => update('soil', e.target.value)} data-testid="select-soil"><option>Red loam</option><option>Black cotton</option><option>Sandy loam</option></select></div></div>
            <div className="field"><label htmlFor="target">What matters most?</label><select id="target" value={form.target} onChange={(e) => update('target', e.target.value)} data-testid="select-target"><option>Build yield steadily</option><option>Reduce input cost</option><option>Recover a stressed crop</option></select></div>
            <div className="pt-2"><div className="flex justify-between items-center mb-3"><label htmlFor="moisture" className="eyebrow">Current moisture</label><span className="mono text-[12px] text-[#55743f]">{form.moisture}%</span></div><input id="moisture" type="range" min="10" max="80" value={form.moisture} onChange={(e) => update('moisture', Number(e.target.value))} data-testid="slider-moisture" /></div>
            <div><div className="flex justify-between items-center mb-3"><label htmlFor="nitrogen" className="eyebrow">Nitrogen index</label><span className="mono text-[12px] text-[#55743f]">{form.nitrogen}/100</span></div><input id="nitrogen" type="range" min="1" max="100" value={form.nitrogen} onChange={(e) => update('nitrogen', Number(e.target.value))} data-testid="slider-nitrogen" /></div>
            {analysisError && <div className="rounded-lg border border-[#e1b4a5] bg-[#f7e5de] text-[#934d3e] p-3 text-[12px] flex gap-2" role="alert" data-testid="status-analysis-error"><CircleAlert size={15} className="shrink-0" /> {analysisError}</div>}
            <button type="submit" disabled={analyzing} className="btn-primary w-full mt-2 disabled:opacity-60 disabled:cursor-wait" data-testid="button-run-analysis">{analyzing ? <><Activity size={16} className="animate-pulse" /> Reading field signals…</> : <><Sparkles size={16} /> {submitted ? 'Refresh field reading' : 'Run field analysis'} <ChevronRight size={15} /></>}</button>
          </form>
          <div className="mt-5 pt-4 border-t border-[#e5e0d1] text-[11px] muted flex gap-2"><Info size={14} className="shrink-0 text-[#719c54]" /> Demo mode uses the latest Green Valley sensor readings.</div>
        </section>
        <section className="result-banner p-6 sm:p-8 min-h-[560px]" data-testid="panel-analysis-result">
          {!submitted ? <div className="h-full min-h-[480px] flex flex-col justify-center max-w-md"><div className="w-12 h-12 rounded-xl bg-[#354d48] grid place-items-center text-[#b6d67b] mb-5"><ScanLine size={23} /></div><div className="eyebrow text-[#aabd9d]">Waiting for your read</div><h2 className="display text-4xl mt-3">Your field,<br />in context.</h2><p className="text-[13px] text-[#b8c5b6] leading-relaxed mt-4">The recommendation is not a bag label. It is a timing decision built from soil, crop demand, moisture, and the sky above this plot.</p><div className="flex gap-6 mt-9 text-[10px] text-[#aabd9d] font-mono"><span>01 · GROUND</span><span>02 · SIGNALS</span><span>03 · ACTION</span></div></div> :
            <div className="page-enter"><div className="flex justify-between items-start"><div><div className="eyebrow text-[#b6d67b]">Analysis complete · 07:14 IST</div><h2 className="display text-4xl mt-3">Feed the soil,<br /><span className="text-[#b6d67b]">not the habit.</span></h2></div><CircleCheck className="text-[#b6d67b]" size={26} /></div><p className="text-[13px] text-[#c1ccbd] leading-relaxed mt-5 max-w-lg">For <strong className="text-[#f1f2e4]">{form.crop}</strong> on {form.soil.toLowerCase()}, a staged nitrogen plan protects the crop through Saturday's rain window.</p>
              <div className="grid sm:grid-cols-3 gap-3 mt-8"><div className="rounded-lg bg-[#314b49] p-4"><div className="eyebrow text-[#aabd9d]">Total N</div><div className="text-2xl font-serif font-bold mt-2">42 kg<span className="text-[11px] font-sans font-normal text-[#aabd9d]"> / acre</span></div></div><div className="rounded-lg bg-[#314b49] p-4"><div className="eyebrow text-[#aabd9d]">First pass</div><div className="text-2xl font-serif font-bold mt-2">25 kg</div></div><div className="rounded-lg bg-[#314b49] p-4"><div className="eyebrow text-[#aabd9d]">Timing</div><div className="text-2xl font-serif font-bold mt-2">Day 4</div></div></div>
              <div className="mt-8 border-t border-[#49605b] pt-5"><div className="text-[11px] text-[#aabd9d] font-mono uppercase tracking-wider">Recommended blend</div><div className="flex items-center justify-between mt-3"><div><div className="font-semibold text-[14px]">Urea + neem cake</div><div className="text-[12px] text-[#aabd9d] mt-1">Split application · lower loss profile</div></div><div className="text-right"><div className="text-xl font-serif font-bold text-[#b6d67b]">4.6 / 5</div><div className="text-[10px] text-[#aabd9d]">fit score</div></div></div></div>
              <div className="flex flex-wrap gap-3 mt-8 no-print"><Link href="/strategies" className="btn-primary" data-testid="link-see-strategies"><FlaskConical size={15} /> See all strategies</Link><button type="button" className="btn-dark" onClick={() => window.print()} data-testid="button-print-plan"><Printer size={15} /> Print plan</button><button type="button" className="btn-dark" onClick={downloadPlan} data-testid="button-download-plan"><Download size={15} /> Download</button></div>
            </div>}
        </section>
      </div>
      <div className="app-footer flex justify-between"><span>ANALYSIS ENGINE · LOCAL DEMO</span><span>TRACEABLE RECOMMENDATION · v1.4</span></div>
    </div>
  );
}

const strategies = [
  { name: 'Steady soil', note: 'Balanced, low-loss program', score: '92', cost: '₹ 4,860', yield: '+11–14%', risk: 'Low', featured: true, color: '#719c54' },
  { name: 'Yield push', note: 'Higher response, tighter timing', score: '84', cost: '₹ 6,180', yield: '+16–19%', risk: 'Medium', color: '#d69435' },
  { name: 'Regenerative', note: 'Build the soil between harvests', score: '79', cost: '₹ 5,420', yield: '+7–10%', risk: 'Low', color: '#4b91a0' },
  { name: 'Lean input', note: 'Protect cash, accept a slower climb', score: '71', cost: '₹ 3,240', yield: '+4–7%', risk: 'Medium', color: '#8a7561' },
];
function Strategies() {
  const [selected, setSelected] = useState(0);
  return (
    <div className="content page-enter">
      <SectionHeader eyebrow="Strategy lab · 4 pathways" title={<>Choose the<br /><span className="text-[#719c54]">shape of the season.</span></>} description="Every plan is a trade-off made visible: rupees in, kilograms out, and how much uncertainty the field can carry." action={<button type="button" className="btn-quiet no-print" onClick={() => window.alert('Strategy comparison copied to clipboard in demo mode.')} data-testid="button-share-strategies"><Send size={15} /> Share comparison</button>} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {strategies.map((plan, i) => <button type="button" key={plan.name} className={`card text-left p-5 card-hover ${selected === i ? 'ring-2 ring-[#93b75e] bg-[#edf2de]' : ''}`} onClick={() => setSelected(i)} data-testid={`button-strategy-${i}`}><div className="flex justify-between items-center"><span className="w-2.5 h-2.5 rounded-full" style={{ background: plan.color }} /><span className="mono text-[10px] text-[#68756d]">{plan.score} fit</span></div><div className="font-semibold text-[14px] mt-5">{plan.name}</div><div className="text-[11px] muted mt-1 leading-snug">{plan.note}</div><div className="mt-6 text-[20px] font-serif font-bold">{plan.cost}</div><div className="text-[10px] mono muted mt-1">EST. INPUT / ACRE</div></button>)}
      </div>
      <section className="card table-wrap" data-testid="table-strategy-comparison">
        <div className="p-6 pb-2 flex justify-between items-center"><div><div className="eyebrow">Side by side</div><h2 className="section-title mt-1">The practical difference</h2></div><span className="tiny-tag tag-green"><CircleCheck size={12} /> Recommended: {strategies[selected].name}</span></div>
        <table className="comparison-table"><thead><tr><th>Measure</th>{strategies.map((plan, i) => <th className={selected === i ? 'plan-featured' : ''} key={plan.name}>{plan.name}</th>)}</tr></thead><tbody>
          <tr><td>Expected yield lift</td>{strategies.map((p, i) => <td className={selected === i ? 'plan-featured font-bold' : ''} key={p.name}>{p.yield}</td>)}</tr>
          <tr><td>Timing pattern</td>{strategies.map((p, i) => <td className={selected === i ? 'plan-featured' : ''} key={p.name}>{i === 0 ? '2 split passes' : i === 1 ? '3 passes' : i === 2 ? '1 + compost' : '1 pass'}</td>)}</tr>
          <tr><td>Loss exposure</td>{strategies.map((p, i) => <td className={selected === i ? 'plan-featured' : ''} key={p.name}><span className={`tiny-tag ${p.risk === 'Low' ? 'tag-green' : 'tag-amber'}`}>{p.risk}</span></td>)}</tr>
          <tr><td>Best when</td>{strategies.map((p, i) => <td className={selected === i ? 'plan-featured' : ''} key={p.name}>{i === 0 ? 'Rain is uncertain' : i === 1 ? 'Crop is vigorous' : i === 2 ? 'Soil is the asset' : 'Cash is tight'}</td>)}</tr>
          <tr><td>AgroPulse fit score</td>{strategies.map((p, i) => <td className={`${selected === i ? 'plan-featured' : ''} font-bold`} key={p.name}>{p.score}<span className="font-normal text-[#78837d]"> / 100</span></td>)}</tr>
        </tbody></table>
        <div className="p-6 border-t border-[#e7e2d5] flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center"><p className="text-[12px] muted max-w-lg"><Info size={14} className="inline mr-1 text-[#719c54]" /> Score weighs crop demand, {formNote(selected)} and Green Valley's last three seasons.</p><Link href="/analyze" className="btn-primary no-print" data-testid="link-refine-plan">Refine this plan <ChevronRight size={15} /></Link></div>
      </section>
      <div className="app-footer flex justify-between"><span>MODEL TRACE · 6 SIGNALS · 4 SCENARIOS</span><span>PRICES EST. JULY 2024 · INR</span></div>
    </div>
  );
}
function formNote(index: number) { return index === 0 ? 'rain probability' : index === 1 ? 'yield ambition' : index === 2 ? 'soil recovery' : 'input budget'; }

function SoilHistory() {
  const [season, setSeason] = useState('All seasons');
  const path = season === 'Kharif 2024' ? 'M 0 118 C 70 110 82 96 145 100 S 220 82 290 80 S 350 61 430 66 S 515 44 600 43' : 'M 0 122 C 70 118 82 100 145 108 S 220 72 290 88 S 350 57 430 72 S 515 43 600 50';
  return (
    <div className="content page-enter">
      <SectionHeader eyebrow="Soil history · 2022—2024" title={<>The ground<br /><span className="text-[#719c54]">keeps receipts.</span></>} description="Seasonal movement across your sampled plots. Small shifts become useful when you can see their direction." action={<div className="flex gap-2 no-print">{['All seasons', 'Kharif 2024'].map((item) => <button key={item} type="button" className={`btn-quiet text-[11px] ${season === item ? 'bg-[#e4ecd3] border-[#b5cc91] text-[#4f6a35]' : ''}`} onClick={() => setSeason(item)} data-testid={`button-season-${item.toLowerCase().replaceAll(' ', '-')}`}>{item}</button>)}</div>} />
      <div className="grid lg:grid-cols-[1.35fr_.65fr] gap-4">
        <section className="card p-6 sm:p-7" data-testid="card-soil-trend"><div className="flex justify-between items-start"><div><div className="eyebrow">Plot average · {season}</div><h2 className="section-title mt-1">Soil vitality index</h2></div><div className="tiny-tag tag-green"><TrendingUp size={13} /> +12 pts</div></div>
          <div className="flex items-end gap-3 mt-7"><div className="text-5xl font-serif font-bold tracking-[-.07em]">74</div><div className="muted text-[12px] mb-2">out of 100<br /><span className="text-[#719c54]">↑ 8 from 2022</span></div></div>
          <div className="mt-7"><svg viewBox="0 0 600 160" className="w-full h-[210px]" role="img" aria-label="Soil vitality line chart"><line x1="0" y1="20" x2="600" y2="20" className="chart-grid" /><line x1="0" y1="70" x2="600" y2="70" className="chart-grid" /><line x1="0" y1="120" x2="600" y2="120" className="chart-grid" /><path d={path} className="chart-line" /><path d="M 0 135 C 70 130 82 123 145 126 S 220 114 290 110 S 350 95 430 99 S 515 81 600 88" className="chart-line amber" /><g className="fill-[#7a857d] text-[10px]"><text x="0" y="154">2022</text><text x="278" y="154">2023</text><text x="558" y="154">2024</text></g></svg><div className="flex gap-5 text-[11px] muted mt-1"><span className="flex items-center gap-2"><span className="w-2 h-2 bg-[#719c54] rounded-full" /> Vitality index</span><span className="flex items-center gap-2"><span className="w-2 h-2 bg-[#d69435] rounded-full" /> Organic carbon</span></div></div>
        </section>
        <section className="card p-6 sm:p-7" data-testid="card-soil-metrics"><div className="eyebrow">Latest sample · 12 Jul</div><h2 className="section-title mt-1">What changed</h2><div className="space-y-5 mt-7">
          {[['pH balance', '6.4', 'steady', 'tag-green'], ['Organic carbon', '0.72%', '+0.09%', 'tag-green'], ['Available N', '228 kg/ha', '+18 kg', 'tag-green'], ['Available P', '31 kg/ha', '−4 kg', 'tag-amber']].map(([label, value, delta, tone], i) => <div key={label} className="border-b border-[#e7e2d5] pb-4" data-testid={`metric-soil-${i}`}><div className="flex justify-between"><span className="text-[12px] muted">{label}</span><span className={`tiny-tag ${tone}`}>{delta}</span></div><div className="font-serif font-bold text-2xl mt-2">{value}</div></div>)}
          </div><Link href="/analyze" className="btn-quiet mt-6 text-[11px] w-full justify-center" data-testid="link-new-soil-analysis"><RotateCcw size={14} /> Add latest field read</Link>
        </section>
      </div>
      <section className="card p-6 sm:p-7 mt-4" data-testid="card-seasonal-notes"><div className="flex justify-between items-start"><div><div className="eyebrow">Seasonal notes</div><h2 className="section-title mt-1">The field's longer story</h2></div><ShieldCheck size={21} className="text-[#719c54]" /></div><div className="grid md:grid-cols-3 gap-4 mt-6">{[['2022 · Kharif', 'Baseline', 'A tired topsoil after two consecutive high-input seasons.'], ['2023 · Rabi', 'Turning point', 'Compost and split feeding brought carbon back above 0.6%.'], ['2024 · Kharif', 'Current signal', 'Water is holding longer. The root zone is doing more work.']].map(([year, label, note], i) => <div key={year} className="bg-[#f0eddf] rounded-xl p-5" data-testid={`note-season-${i}`}><div className="mono text-[10px] text-[#719c54]">{year}</div><div className="font-semibold text-[14px] mt-3">{label}</div><p className="text-[12px] muted leading-relaxed mt-2">{note}</p></div>)}</div></section>
      <div className="app-footer flex justify-between"><span>SOIL LEDGER · 14 SAMPLES</span><span>LAST LAB SYNC · 12 JUL 2024</span></div>
    </div>
  );
}

const initialInsights = [
  { title: 'Nitrogen dip in East plot', body: 'Finger millet canopy signal is 12 points below its 14-day baseline. Split feeding after irrigation is likely to recover it.', tag: 'ACTION', age: '18 min ago', tone: 'warning', icon: CircleAlert },
  { title: 'Rain window approaching', body: '62% probability of 18–24 mm rainfall on Saturday evening. Hold granular application until the window clears.', tag: 'WEATHER', age: '42 min ago', tone: 'critical', icon: CloudRain },
  { title: 'Moisture holding longer', body: 'North block stayed above 35% volumetric moisture for 31 hours — 9 hours longer than last cycle.', tag: 'POSITIVE', age: '2 h ago', tone: 'green', icon: CircleCheck },
  { title: 'pH drift is contained', body: 'Latest soil sample reads 6.4. No lime adjustment needed this cycle; continue organic carbon program.', tag: 'SOIL', age: 'Yesterday', tone: 'green', icon: Activity },
];
function Insights() {
  const [items, setItems] = useState(initialInsights);
  const [filter, setFilter] = useState('All');
  const shown = items.filter((item) => filter === 'All' || item.tag === filter);
  return (
    <div className="content page-enter">
      <SectionHeader eyebrow="Signal desk · 4 live reads" title={<>The useful<br /><span className="text-[#719c54]">noise.</span></>} description="Not every signal is an emergency. These are the few that deserve a decision, a look, or a quiet nod." action={<button type="button" className="btn-quiet no-print" onClick={() => setItems(initialInsights)} data-testid="button-refresh-insights"><RotateCcw size={14} /> Refresh signals</button>} />
      <div className="flex gap-2 flex-wrap mb-5 no-print">{['All', 'ACTION', 'WEATHER', 'POSITIVE', 'SOIL'].map((item) => <button key={item} type="button" onClick={() => setFilter(item)} className={`tiny-tag border ${filter === item ? 'bg-[#dce9c1] border-[#b9cf93] text-[#4f6a35]' : 'bg-[#faf8f0] border-[#d7d1c0] text-[#6d7e77]'}`} data-testid={`button-filter-${item.toLowerCase()}`}>{item}</button>)}</div>
      {shown.length === 0 ? <div className="empty-state" data-testid="empty-insights"><Sparkles size={25} className="mx-auto mb-3 text-[#719c54]" /><div className="font-semibold">The field is quiet.</div><p className="text-[12px] mt-2">No {filter.toLowerCase()} signals need your attention right now.</p><button type="button" className="btn-quiet text-[11px] mt-4" onClick={() => setFilter('All')} data-testid="button-clear-filter">Show all signals</button></div> :
        <div className="grid lg:grid-cols-2 gap-4">{shown.map((item, i) => { const Icon = item.icon; return <article className={`card insight-card ${item.tone === 'warning' ? 'warning' : item.tone === 'critical' ? 'critical' : ''} p-6`} key={item.title} data-testid={`card-insight-${i}`}><div className="flex justify-between gap-4"><div className={`w-9 h-9 rounded-lg grid place-items-center ${item.tone === 'critical' ? 'bg-[#f2dcd3] text-[#a04c40]' : item.tone === 'warning' ? 'bg-[#f5e8c7] text-[#96611b]' : 'bg-[#e5efd1] text-[#55743f]'}`}><Icon size={17} /></div><button type="button" className="text-[#9aa29a] hover:text-[#34474b]" onClick={() => setItems((prev) => prev.filter((signal) => signal.title !== item.title))} aria-label={`Dismiss ${item.title}`} data-testid={`button-dismiss-insight-${i}`}><X size={16} /></button></div><div className="flex items-center gap-2 mt-5"><span className={`tiny-tag ${item.tone === 'critical' ? 'tag-red' : item.tone === 'warning' ? 'tag-amber' : 'tag-green'}`}>{item.tag}</span><span className="text-[10px] mono text-[#8b958d]">{item.age}</span></div><h2 className="font-serif font-bold text-[20px] tracking-[-.03em] mt-3">{item.title}</h2><p className="text-[13px] muted leading-relaxed mt-2">{item.body}</p><div className="mt-5 pt-4 border-t border-[#e7e2d5] flex justify-between items-center"><Link href={item.tag === 'SOIL' ? '/soil-history' : item.tag === 'ACTION' ? '/analyze' : '/strategies'} className="text-[11px] text-[#55743f] font-bold flex items-center gap-1" data-testid={`link-act-insight-${i}`}>{item.tag === 'WEATHER' ? 'Review timing' : 'Open decision'} <ChevronRight size={13} /></Link><span className="text-[10px] mono text-[#9aa29a]">FIELD 03</span></div></article> })}</div>}
      <div className="mt-5 rounded-xl bg-[#e8eddc] border border-[#d2dec0] p-5 flex gap-3 items-start"><div className="text-[#55743f] mt-0.5"><Info size={16} /></div><p className="text-[12px] text-[#60705e] leading-relaxed"><strong>How AgroPulse thinks:</strong> signals are ranked by crop impact, confidence, and the number of days before a decision becomes expensive.</p></div>
      <div className="app-footer flex justify-between"><span>ALERTS · RANKED BY FIELD IMPACT</span><span>NO ACTION TAKEN WITHOUT YOUR SAY</span></div>
    </div>
  );
}

function Router() {
  return <Switch><Route path="/" component={Home} /><Route path="/analyze" component={Analyze} /><Route path="/strategies" component={Strategies} /><Route path="/soil-history" component={SoilHistory} /><Route path="/insights" component={Insights} /><Route component={NotFound} /></Switch>;
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Shell><RoutedErrorBoundary><Router /></RoutedErrorBoundary></Shell></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}

export default App;