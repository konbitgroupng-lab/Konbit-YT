import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  TrendingUp,
  DollarSign,
  Zap,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Sparkles,
  Target,
  Sliders,
  CheckCircle,
  Menu,
  X,
  FileText,
  BadgeAlert,
  Users
} from "lucide-react";

// Types for AI Strategy output
interface StrategyPlan {
  projectedIncreasePercent: number;
  cashflowStrategyTitle: string;
  coreValueProposition: string;
  threeStepActionPlan: Array<{
    stepName: string;
    stepDescription: string;
    estimatedDaysToImplement: number;
  }>;
  pricingOptimizationModel: {
    currentModel: string;
    proposedModel: string;
    estimatedIncreasePerProject: number;
    proposedPricePoint: number;
  };
  quickWins: Array<string>;
  scalingPhases: Array<{
    phaseTitle: string;
    actions: Array<string>;
    outcomeMetric: string;
  }>;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Custom scroll tracking for curved edges and scaling
  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 450], [1, 0.94]);
  const heroBorderRadius = useTransform(scrollY, [0, 450], ["0px", "24px"]);
  const heroY = useTransform(scrollY, [0, 450], [0, -15]);
  
  // Custom cursor position
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [cursorHovering, setCursorHovering] = useState(false);

  // Form parameters
  const [niche, setNiche] = useState("Brand Design");
  const [monthlyRevenue, setMonthlyRevenue] = useState(12000);
  const [projectPrice, setProjectPrice] = useState(3500);
  const [teamSize, setTeamSize] = useState(3);
  const [bottleneck, setBottleneck] = useState("Pitching Value");

  // Strategy Loader & Results
  const [loading, setLoading] = useState(false);
  const [loaderMessage, setLoaderMessage] = useState("");
  const [strategy, setStrategy] = useState<StrategyPlan | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const strategyRef = useRef<HTMLDivElement>(null);

  // Ethos accordion open state
  const [openEthos, setOpenEthos] = useState<string | null>("01");

  // Rotate custom messages during AI generation
  const loadingTips = [
    "Analyzing your current revenue architecture...",
    "Repositioning core value vectors with Claude AI...",
    "Reconstructing value-pricing matrix...",
    "Unlocking 2.5x price point potential...",
    "Generating actionable scale sprint path..."
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      let idx = 0;
      setLoaderMessage(loadingTips[0]);
      interval = setInterval(() => {
        idx = (idx + 1) % loadingTips.length;
        setLoaderMessage(loadingTips[idx]);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  // Handle custom cursor tracking (desktop only)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // AI Generation fetch
  const generateStrategy = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStrategy(null);
    setErrorMsg("");

    try {
      const response = await fetch("/api/scale-strategy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentMonthlyRevenue: monthlyRevenue,
          averageProjectPrice: projectPrice,
          currentClientCount: Math.max(1, Math.round(monthlyRevenue / (projectPrice || 1))),
          mainNiche: niche,
          teamSize: teamSize,
          biggestBottleneck: bottleneck
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate strategy blueprint.");
      }

      const data = await response.json();
      setStrategy(data);
      
      // Auto scroll to results smoothly
      setTimeout(() => {
        strategyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    } catch (err: any) {
      setErrorMsg(err?.message || "An unexpected connection error occurred.");
    } finally {
      setLoading(false);
    }
  };

  // Testimonials Carousel State
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonials = [
    {
      agency: "Apex UI studio",
      quote: "Elli and the formula suggested by ScaleAgency helped us transition from $4,000 project fees to custom retainer models starting at $15,000/mo. Our team grew from 2 to 6, while working with higher tier technology startups.",
      author: "Julius Vance",
      role: "Creative Director & Founder",
      revenueGain: "+180% Revenue Increase",
      niche: "UI/UX & Brand Systems"
    },
    {
      agency: "Vektor Motion Group",
      quote: "We were trapped pitching commoditized video renders. By applying the value-pricing formula, we packaged our assets as 'Design Capital' rather than production hours. Clients no longer debate our proposals.",
      author: "Sonia Geller",
      role: "Managing Partner",
      revenueGain: "$45,000 extra cashflow",
      niche: "High-end 3D & Brand Identity"
    },
    {
      agency: "Formwork Architectural Lab",
      quote: "Our monthly revenue was spinning at a low margin trap. Repositioning with the premium retainer model shifted our cashflow inside 45 days. Genuinely the cleanest business shift we have made.",
      author: "Marcus Chen",
      role: "Founder",
      revenueGain: "2.5X Price Point Shift",
      niche: "Interaction & Space Design"
    }
  ];

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative min-h-screen bg-bg-dark text-[#F5F5F7] overflow-x-hidden select-none">

      {/* Skip to main content — keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg focus:text-sm focus:font-medium focus:shadow-lg focus:outline-none"
      >
        Skip to content
      </a>

      {/* Custom Luminous Cursor (Hidden on touch devices) */}
      <div 
        className="pointer-events-none fixed z-50 hidden md:block rounded-full bg-primary/20 backdrop-blur-[1px] transition-all duration-200 ease-out"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          width: cursorHovering ? "52px" : "32px",
          height: cursorHovering ? "52px" : "32px",
          transform: "translate(-50%, -50%)",
          border: "2px solid rgba(41, 151, 255, 0.4)",
          boxShadow: cursorHovering ? "0 0 15px rgba(0, 113, 227, 0.5)" : "none"
        }}
      />

      {/* Floating Header */}
      <header className="sticky top-0 z-40 w-full bg-bg-dark/70 backdrop-blur-xl border-b border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2" onMouseEnter={() => setCursorHovering(true)} onMouseLeave={() => setCursorHovering(false)}>
            <div className="hidden sm:block text-primary font-bold text-lg font-display tracking-tight flex items-center gap-1">
              <span className="text-white font-light">Scale</span>Agency
            </div>
            <div className="block sm:hidden text-primary font-bold text-lg font-display">
              S<span className="text-white font-light">A</span>
            </div>
          </a>

          {/* Nav Items with custom brackets hover state */}
          <nav className="hidden md:flex items-center gap-8 font-mono text-xs text-[#A1A1A6]">
            {["features", "strategy-planner", "testimonials", "ethos"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className="group relative inline-flex items-center justify-center py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 rounded"
                onMouseEnter={() => setCursorHovering(true)}
                onMouseLeave={() => setCursorHovering(false)}
              >
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-primary mr-1 font-bold">(</span>
                <span className="group-hover:text-[#F5F5F7] transition-colors duration-200 uppercase tracking-widest">{item.replace("-", " ")}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-primary ml-1 font-bold">)</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a 
              href="#strategy-planner" 
              className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-full bg-primary text-xs font-mono font-medium tracking-wide hover:bg-secondary transition-colors duration-300 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-dark"
              onMouseEnter={() => setCursorHovering(true)}
              onMouseLeave={() => setCursorHovering(false)}
            >
              Analyze Cashflow
            </a>
            {/* Mobile menu trigger */}
            <button
              className="block md:hidden text-white/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 rounded p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bg-dark border-b border-white/[0.04] p-6 font-mono text-sm space-y-4"
          >
            {["features", "strategy-planner", "testimonials", "ethos"].map((item) => (
              <a 
                key={item} 
                href={`#${item}`} 
                className="block text-[#A1A1A6] hover:text-white uppercase tracking-wider"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.replace("-", " ")}
              </a>
            ))}
            <a 
              href="#strategy-planner" 
              className="block w-full text-center py-2 rounded-full bg-primary text-xs tracking-wider uppercase"
              onClick={() => setMobileMenuOpen(false)}
            >
              SCALE REPORT
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main-content" className="relative z-10">

        {/* 1. HERO SECTION WITH NORTHERN LIGHTS MESH GRADIENTS */}
        <section className="relative bg-bg-dark pt-1 origin-top overflow-visible z-20">
          <motion.div 
            style={{ scale: heroScale, borderRadius: heroBorderRadius, y: heroY }}
            className="w-full relative overflow-hidden min-h-[90vh] flex items-center justify-center px-6 py-20 mesh-gradient-bg border-b border-white/[0.04] origin-top shadow-3xl"
          >
            {/* Luminous Animated Shapes */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full mesh-circle-1 pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full mesh-circle-2 pointer-events-none" />

            <div className="max-w-4xl mx-auto text-center relative z-20 space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08]"
              >
                <Sparkles size={12} className="text-[#2997FF]" />
                <span className="text-[11px] font-mono tracking-widest text-[#2997FF] uppercase">
                  Now serving elite design studios
                </span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-4xl md:text-6xl font-display font-bold tracking-tight leading-[1.1] text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/70"
              >
                Helping Design Agencies Increase Their Income.
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg md:text-2xl text-[#A1A1A6] font-light max-w-3xl mx-auto leading-relaxed"
              >
                Escape the low-price commodity loop. Scale your design studio with premium value-pricing formulas, asymmetric positioning, and our custom AI strategic cashflow engine.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4"
              >
                <a 
                  href="#strategy-planner" 
                  className="w-full sm:w-auto h-14 px-8 rounded-full bg-primary hover:bg-secondary active:scale-[0.98] text-white font-medium text-sm flex items-center justify-center gap-2 shadow-lg transition-all hover:scale-[1.02] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black/30"
                  onMouseEnter={() => setCursorHovering(true)}
                  onMouseLeave={() => setCursorHovering(false)}
                >
                  <span>CLAIM YOUR BESPOKE STRATEGY</span>
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#features"
                  className="w-full sm:w-auto h-14 px-8 rounded-full bg-white/5 hover:bg-white/10 text-white font-medium text-sm flex items-center justify-center gap-2 border border-white/10 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-black/30"
                  onMouseEnter={() => setCursorHovering(true)}
                  onMouseLeave={() => setCursorHovering(false)}
                >
                  <span>EXPLORE VALUE FORMULA</span>
                </a>
              </motion.div>

              {/* MONOSPACE METRICS OVERVIEW */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-16 border-t border-white/[0.04] max-w-2xl mx-auto font-mono text-center"
              >
                <div>
                  <p className="text-[10px] text-[#A1A1A6] uppercase tracking-widest mb-1">( OUTLIER GAINS )</p>
                  <p className="text-2xl font-bold font-display text-[#2997FF]">2.5X - 3.8X</p>
                  <p className="text-[11px] text-[#A1A1A6] mt-1">Average retainer scale</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#A1A1A6] uppercase tracking-widest mb-1">( CONTRACT ADJUSTMENTS )</p>
                  <p className="text-2xl font-bold font-display text-white">45 DAYS</p>
                  <p className="text-[11px] text-[#A1A1A6] mt-1">Median transition speed</p>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <p className="text-[10px] text-[#A1A1A6] uppercase tracking-widest mb-1">( TOTAL AGENCY WEALTH )</p>
                  <p className="text-2xl font-bold font-display text-[#2997FF]">$14M+</p>
                  <p className="text-[11px] text-[#A1A1A6] mt-1">Extra client income unlocked</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* 2. LOGO ROLLING MARQUEE */}
        <section className="bg-bg-dark py-10 border-y border-white/[0.04] overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-center font-mono text-[10px] text-[#636366] uppercase tracking-wider mb-6">
              PARTNER BRAND COLLABORATIONS & SYSTEMS EXCLUSIVITY
            </p>
            <div className="relative w-full flex items-center justify-start overflow-hidden">
              <div className="animate-marquee whitespace-nowrap flex items-center gap-16 text-xl tracking-widest text-[#636366] font-display uppercase font-light">
                <span>FORM.WORK STUDIO</span>
                <span className="text-primary font-bold">•</span>
                <span>VECTOR DRAFT</span>
                <span className="text-primary font-bold">•</span>
                <span>APEX SYSTEMS</span>
                <span className="text-primary font-bold">•</span>
                <span>DREAMSAKE LAB</span>
                <span className="text-primary font-bold">•</span>
                <span>BASIS GROUP</span>
                <span className="text-primary font-bold">•</span>
                <span>TRUESTATE IA</span>
                <span className="text-primary font-bold">•</span>
                {/* Duplicate for infinite effect */}
                <span>FORM.WORK STUDIO</span>
                <span className="text-primary font-bold">•</span>
                <span>VECTOR DRAFT</span>
                <span className="text-primary font-bold">•</span>
                <span>APEX SYSTEMS</span>
                <span className="text-primary font-bold">•</span>
                <span>DREAMSAKE LAB</span>
                <span className="text-primary font-bold">•</span>
                <span>BASIS GROUP</span>
                <span className="text-primary font-bold">•</span>
                <span>TRUESTATE IA</span>
                <span className="text-primary font-bold">•</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE CALC / AI Blueprint DEVELOPED LIVE */}
        <section id="strategy-planner" className="py-24 px-6 relative bg-gradient-to-b from-bg-dark to-[#161618]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            <div className="lg:col-span-5 space-y-8 lg:pt-16">
              <div className="space-y-4">
                <span className="font-mono text-xs uppercase text-primary tracking-widest">
                  ( FINANCIAL ENGINE v2.5 )
                </span>
                <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
                  Design Studio Income Blueprint
                </h2>
                <p className="text-base text-[#A1A1A6] font-light leading-relaxed">
                  Provide your agency's parameters below. Our Claude AI agent will compile your customized positioning and value architecture to help double your project revenue.
                </p>
              </div>

              {/* Slider & Input Form */}
              <form onSubmit={generateStrategy} className="p-6 bg-white/[0.02] border border-white/[0.05] rounded-2xl relative space-y-6">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-[#A1A1A6] tracking-wider mb-2">
                    Studio Focus Niche
                  </label>
                  <select
                    className="w-full bg-[#1c1c1e] text-white border border-white/10 rounded-lg px-3 h-11 text-sm focus:outline-none focus:border-primary focus-visible:ring-1 focus-visible:ring-primary transition-colors cursor-pointer"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                  >
                    <option>UI/UX Design Studio</option>
                    <option>Brand Identity + Strategy</option>
                    <option>No-Code / Webflow Agency</option>
                    <option>Creative Design Retainers</option>
                    <option>Complex Product Design</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="font-mono text-[10px] uppercase text-[#A1A1A6] tracking-wider">
                      Current Monthly Revenue
                    </label>
                    <span className="text-primary font-mono text-sm font-semibold">${monthlyRevenue.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="3000" 
                    max="100000" 
                    step="2000"
                    value={monthlyRevenue} 
                    onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[9px] text-[#636366] font-mono mt-1">
                    <span>$3K/mo</span>
                    <span>$100K/mo</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="font-mono text-[10px] uppercase text-[#A1A1A6] tracking-wider">
                      Average Project/Retainer Fee
                    </label>
                    <span className="text-primary font-mono text-sm font-semibold">${projectPrice.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1000" 
                    max="30000" 
                    step="500"
                    value={projectPrice} 
                    onChange={(e) => setProjectPrice(Number(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-[9px] text-[#636366] font-mono mt-1">
                    <span>$1K/project</span>
                    <span>$30K/project</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-[#A1A1A6] tracking-wider mb-2">
                      Team Size
                    </label>
                    <input 
                      type="number" 
                      min="1" 
                      max="50"
                      value={teamSize}
                      onChange={(e) => setTeamSize(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full bg-[#1c1c1e] text-white border border-white/10 rounded-lg px-3 h-11 text-sm focus:outline-none focus:border-primary focus-visible:ring-1 focus-visible:ring-primary transition-colors font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-[#A1A1A6] tracking-wider mb-2">
                      Core Bottleneck
                    </label>
                    <select 
                      className="w-full bg-[#1c1c1e] text-white border border-white/10 rounded-lg px-3 h-11 text-sm focus:outline-none focus:border-primary focus-visible:ring-1 focus-visible:ring-primary transition-colors cursor-pointer"
                      value={bottleneck}
                      onChange={(e) => setBottleneck(e.target.value)}
                    >
                      <option>Pitching Value</option>
                      <option>Finding Clients</option>
                      <option>Low Project Margins</option>
                      <option>Delivery Speed</option>
                      <option>Client Churn</option>
                    </select>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 rounded-lg bg-primary hover:bg-secondary active:scale-[0.99] text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-lg text-white disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  onMouseEnter={() => setCursorHovering(true)}
                  onMouseLeave={() => setCursorHovering(false)}
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Formulating Growth Blueprint...</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span>GENERATE BESPOKE BLUEPRINT</span>
                      <Sparkles size={14} />
                    </div>
                  )}
                </button>
              </form>
            </div>

            {/* Results pane */}
            <div className="lg:col-span-7 flex flex-col justify-center min-h-[400px]" ref={strategyRef}>
              <AnimatePresence mode="wait">
                {/* 1. Default Slate Placeholders */}
                {!loading && !strategy && !errorMsg && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full h-full flex flex-col items-center justify-center text-center p-12 border border-white/[0.04] rounded-2xl bg-white/[0.01]/10 border-dashed"
                  >
                    <Sliders className="text-[#454545] mb-4 w-12 h-12" />
                    <p className="font-display font-bold text-lg text-white/90">Bespoke Scaling Engine Inactive</p>
                    <p className="text-sm text-[#8E8E93] max-w-sm mt-2">
                      Adjust your target parameters on the left and trigger the blueprint calculation system above.
                    </p>
                  </motion.div>
                )}

                {/* 2. Loading State */}
                {loading && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full flex flex-col items-center justify-center text-center p-16 bg-white/[0.01] border border-white/[0.04] rounded-2xl space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                    <div className="space-y-2">
                      <p className="font-mono text-xs text-[#2997FF] uppercase tracking-wider">{loaderMessage}</p>
                      <p className="text-xs text-[#8E8E93]">Claude AI is building customized strategic pricing models...</p>
                    </div>
                  </motion.div>
                )}

                {/* 3. Error state */}
                {errorMsg && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-8 border border-red-500/20 bg-red-500/[0.03] rounded-2xl space-y-4"
                  >
                    <div className="flex items-center gap-3">
                      <BadgeAlert className="text-red-500" />
                      <h3 className="font-display font-semibold text-white">Calculation Suspended</h3>
                    </div>
                    <p className="text-sm text-red-100/60 leading-relaxed font-mono">
                      {errorMsg}
                    </p>
                    <p className="text-xs text-[#A1A1A6]">
                      Double check your environment configuration for ANTHROPIC_API_KEY.
                    </p>
                  </motion.div>
                )}

                {/* 4. Display generated Strategic Blueprint */}
                {strategy && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.98, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full bg-[#1c1c1e] border border-primary/20 rounded-2xl p-6 md:p-8 space-y-8 relative overflow-hidden shadow-2xl"
                  >
                    {/* Glowing Northern Light backdrops for result */}
                    <div className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full filter blur-[80px] bg-primary/20 pointer-events-none" />

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-white/[0.06]">
                      <div>
                        <span className="font-mono text-[9px] uppercase tracking-wider text-secondary">
                          ( BESPOKE AGENCY DIAGNOSTIC BLUEPRINT )
                        </span>
                        <h3 className="text-2xl font-display font-semibold mt-1 text-white">
                          {strategy.cashflowStrategyTitle}
                        </h3>
                      </div>
                      <div className="px-4 py-2 rounded-xl bg-primary/10 border border-primary/20 text-center">
                        <span className="block font-mono text-[9px] uppercase text-[#2997FF] tracking-widest">
                          REV PROJECTION
                        </span>
                        <span className="text-xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-[#2997FF] to-white">
                          +{strategy.projectedIncreasePercent}% Growth
                        </span>
                      </div>
                    </div>

                    {/* Repositioning Value Proposition */}
                    <div className="p-4 bg-white/[0.02] border border-white/[0.04] rounded-xl space-y-2">
                      <h4 className="font-mono text-[10px] uppercase text-[#A1A1A6] tracking-wider flex items-center gap-2">
                        <Target size={12} className="text-primary" />
                        Repositioned Core Value Pitching Proposition
                      </h4>
                      <p className="text-base text-white font-light italic leading-relaxed">
                        "{strategy.coreValueProposition}"
                      </p>
                    </div>

                    {/* Interactive current vs proposed pricing model */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                      <div className="space-y-4">
                        <h4 className="font-mono text-[10px] uppercase text-[#2997FF] tracking-widest">
                          ( PRICING OPTIMIZATION MODEL )
                        </h4>
                        <div className="p-4 bg-white/[0.01] border border-white/[0.04] rounded-xl space-y-3">
                          <div>
                            <span className="block text-[10px] text-[#A1A1A6] uppercase">Current Weak Model</span>
                            <span className="text-xs text-white/80 mt-1 block leading-relaxed">{strategy.pricingOptimizationModel.currentModel}</span>
                          </div>
                          <div className="border-t border-white/[0.04] pt-2">
                            <span className="block text-[10px] text-secondary uppercase font-semibold">Repositioned Scaling Model</span>
                            <span className="text-xs text-[#F5F5F7] mt-1 block leading-relaxed">{strategy.pricingOptimizationModel.proposedModel}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-mono text-[10px] uppercase text-[#A1A1A6] tracking-widest">
                          ( REVENUE IMPACT TARGETS )
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 bg-white/[0.02] border border-white/[0.04] rounded-xl text-center">
                            <span className="block text-[9px] text-[#A1A1A6] uppercase">Est. project Gain</span>
                            <span className="text-2xl font-bold font-display text-white mt-2 block">
                              +{strategy.pricingOptimizationModel.estimatedIncreasePerProject}%
                            </span>
                          </div>
                          <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl text-center">
                            <span className="block text-[9px] text-[#2997FF] uppercase">New Target Fee</span>
                            <span className="text-2xl font-bold font-display text-[#2997FF] mt-2 block">
                              ${strategy.pricingOptimizationModel.proposedPricePoint.toLocaleString()}+
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Staggered action steps */}
                    <div className="space-y-3 pt-4">
                      <h4 className="font-mono text-[10px] uppercase text-[#A1A1A6] tracking-wider mb-2">
                        ACTION BLUEPRINTS — IMMEDIATE IMPLEMENTATION
                      </h4>
                      <div className="space-y-3">
                        {strategy.threeStepActionPlan.map((step, idx) => (
                          <div key={idx} className="flex gap-4 p-4 rounded-xl bg-white/[0.01] border border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-[#2997FF] flex items-center justify-center font-mono text-xs font-bold leading-none">
                              0{idx + 1}
                            </div>
                            <div className="space-y-1">
                              <div className="flex justify-between items-center flex-wrap gap-2">
                                <span className="font-display font-medium text-white text-sm">{step.stepName}</span>
                                <span className="text-[10px] uppercase font-mono text-[#D4FF26] bg-[#D4FF26]/10 px-2 py-0.5 rounded-full">
                                  {step.estimatedDaysToImplement} day process
                                </span>
                              </div>
                              <p className="text-xs text-[#A1A1A6] leading-relaxed font-light">{step.stepDescription}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Quick win list */}
                    <div className="p-4 bg-[#D4FF26]/5 border border-[#D4FF26]/10 rounded-xl space-y-2">
                      <h4 className="font-mono text-[10px] uppercase text-[#D4FF26] tracking-wider flex items-center gap-2">
                        <Zap size={12} />
                        QUICK WIN HIGH-CASH PROTOCOLS
                      </h4>
                      <ul className="space-y-1.5 text-xs text-white/90 list-disc list-inside font-light leading-relaxed">
                        {strategy.quickWins.map((win, idx) => (
                          <li key={idx}>{win}</li>
                        ))}
                      </ul>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </section>

        {/* 4. VALUE PROPOSITION DETAILS / 3-COLUMN FEATURES */}
        <section id="features" className="py-24 px-6 bg-bg-dark border-t border-white/[0.04]">
          <div className="max-w-7xl mx-auto space-y-16">
            
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="font-mono text-xs text-primary uppercase tracking-widest">( THE THREE INCOME CORE PILLARS )</span>
              <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight">
                Repositioning For Unfair Cashflow.
              </h2>
              <p className="text-[#A1A1A6] font-light text-base md:text-lg">
                Premium design agencies do not sell prettier vectors. They pitch enterprise strategic growth levers that command 5-figure retainers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Feature 1 */}
              <div 
                className="group relative p-8 rounded-2xl cursor-pointer bg-white/[0.01] border border-white/[0.06] hover:bg-white/[0.03] hover:border-primary/30 hover:shadow-[0_4px_32px_rgba(0,113,227,0.1)] flex flex-col justify-between transition-all duration-300"
                onMouseEnter={() => setCursorHovering(true)}
                onMouseLeave={() => setCursorHovering(false)}
              >
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-[#2997FF]">
                    <DollarSign size={22} />
                  </div>
                  <div className="space-y-2">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#A1A1A6]">PILLAR 01</span>
                    <h3 className="text-xl font-display font-bold text-white group-hover:text-secondary transition-colors duration-200">
                      Asymmetric Value-Pricing
                    </h3>
                    <p className="text-sm text-[#A1A1A6] font-light leading-relaxed">
                      Learn to anchor your price point solely to the scope of potential business revenue increase rather than individual working design hours. Command fees 4x higher.
                    </p>
                  </div>
                </div>
                <div className="pt-6 font-mono text-[11px] text-[#A1A1A6] flex items-center gap-1">
                  <span>( VALUE-DRIVEN PITCH )</span>
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>

              {/* Feature 2 */}
              <div 
                className="group relative p-8 rounded-2xl cursor-pointer bg-white/[0.01] border border-white/[0.06] hover:bg-white/[0.03] hover:border-primary/30 hover:shadow-[0_4px_32px_rgba(0,113,227,0.1)] flex flex-col justify-between transition-all duration-300"
                onMouseEnter={() => setCursorHovering(true)}
                onMouseLeave={() => setCursorHovering(false)}
              >
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-[#2997FF]">
                    <TrendingUp size={22} />
                  </div>
                  <div className="space-y-2">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#A1A1A6]">PILLAR 02</span>
                    <h3 className="text-xl font-display font-bold text-white group-hover:text-secondary transition-colors duration-200">
                      High-Yield Retainers
                    </h3>
                    <p className="text-sm text-[#A1A1A6] font-light leading-relaxed">
                      Deconstruct one-off transactional project models. Replace them with high-yield design partner structures, ensuring steady predictable cashflows.
                    </p>
                  </div>
                </div>
                <div className="pt-6 font-mono text-[11px] text-[#A1A1A6] flex items-center gap-1">
                  <span>( FLUID MONTHLY REVENUE )</span>
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>

              {/* Feature 3 */}
              <div 
                className="group relative p-8 rounded-2xl cursor-pointer bg-white/[0.01] border border-white/[0.06] hover:bg-white/[0.03] hover:border-primary/30 hover:shadow-[0_4px_32px_rgba(0,113,227,0.1)] flex flex-col justify-between transition-all duration-300"
                onMouseEnter={() => setCursorHovering(true)}
                onMouseLeave={() => setCursorHovering(false)}
              >
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-[#2997FF]">
                    <CheckCircle size={22} />
                  </div>
                  <div className="space-y-2">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#A1A1A6]">PILLAR 03</span>
                    <h3 className="text-xl font-display font-bold text-white group-hover:text-secondary transition-colors duration-200">
                      The Packaging Formula
                    </h3>
                    <p className="text-sm text-[#A1A1A6] font-light leading-relaxed">
                      Re-brand commodity design briefs into intellectual capital platforms. Instill a premium aesthetic that instantly positions you above 99% of design competitors.
                    </p>
                  </div>
                </div>
                <div className="pt-6 font-mono text-[11px] text-[#A1A1A6] flex items-center gap-1">
                  <span>( METRIC-BACKED REPUTATION )</span>
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* 5. GORGEOUS ACCORDION (HOW/WHY/WHAT WE DO) MATCHING REFERENCE SITE */}
        <section id="ethos" className="py-24 px-6 relative bg-gradient-to-b from-[#161618] to-bg-dark">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="font-mono text-xs uppercase text-[#A1A1A6] tracking-widest">( THE SCALEAGENCY STANDARDS )</span>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white">Our Strategic Standards</h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  id: "01",
                  title: "How we multiply studio worth",
                  content: "We provide structured positioning models, client-repositioning templates, and high-impact sales assets. We focus on elevating design founders from manual pixel-pushers to strategic growth partners commanding absolute top-tier project rates."
                },
                {
                  id: "02",
                  title: "Why our pricing formulas convert",
                  content: "Because they map design assets directly to business outcome vectors - e.g., product engagement, funding metrics, and organic acquisition scales. Premium clients aren't paying for hours, they're purchasing custom designed outcomes."
                },
                {
                  id: "03",
                  title: "What we look for in studios",
                  content: "We look for committed design founders currently doing beautiful work but stuck under earning. Typically generating $8k-$35k/mo, with high structural deliverability but restricted pricing confidence."
                }
              ].map((faq) => {
                const isOpen = openEthos === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`bg-white/[0.012] border rounded-2xl overflow-hidden transition-all duration-300 ${
                      isOpen ? "border-primary/30" : "border-white/[0.04] hover:border-primary/15"
                    }`}
                  >
                    <button
                      className="w-full px-6 py-5 flex items-center gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-inset rounded-2xl"
                      onClick={() => setOpenEthos(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                    >
                      <span className="font-mono text-xs text-primary font-bold flex-shrink-0">{faq.id}</span>
                      <h4 className="font-display font-bold text-lg text-white md:text-xl flex-1">{faq.title}</h4>
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="flex-shrink-0"
                      >
                        <ChevronDown size={16} className="text-[#636366]" />
                      </motion.div>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0, transition: { duration: 0.2 } }}
                          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="text-sm text-[#A1A1A6] leading-relaxed font-light px-6 pb-5 pl-[3.25rem]">
                            {faq.content}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. SOCIAL PROOF / CAROUSEL TESTIMONIALS */}
        <section id="testimonials" className="py-24 px-6 bg-bg-dark border-t border-white/[0.04]">
          <div className="max-w-7xl mx-auto space-y-16">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div className="space-y-3">
                <span className="font-mono text-xs text-[#2997FF] uppercase tracking-widest">
                  ( HEAR FROM THE OUTLIERS )
                </span>
                <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white">
                  Real scale. No fluff.
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevTestimonial}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-full border border-white/10 hover:border-primary text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  onMouseEnter={() => setCursorHovering(true)}
                  onMouseLeave={() => setCursorHovering(false)}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={handleNextTestimonial}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-full border border-white/10 hover:border-primary text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  onMouseEnter={() => setCursorHovering(true)}
                  onMouseLeave={() => setCursorHovering(false)}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Carousel Content */}
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20, transition: { duration: 0.25 } }}
                  transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#1c1c1e] p-8 md:p-12 rounded-3xl border border-white/[0.04]"
                >
                  {/* Big stats callout */}
                  <div className="lg:col-span-4 space-y-4">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#A1A1A6]">
                      ( REPORTED STUDIO ACCOMPLISHMENTS )
                    </span>
                    <p className="text-3xl md:text-4xl font-display font-bold text-primary">
                      {testimonials[activeTestimonial].revenueGain}
                    </p>
                    <p className="text-xs text-[#A1A1A6] font-mono uppercase">
                      Studio Focus: {testimonials[activeTestimonial].niche}
                    </p>
                  </div>

                  {/* Quote block */}
                  <div className="lg:col-span-8 space-y-6">
                    <p className="text-lg md:text-2xl text-[#F5F5F7] font-light leading-relaxed italic">
                      {testimonials[activeTestimonial].quote}
                    </p>
                    <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                        {testimonials[activeTestimonial].author[0]}
                      </div>
                      <div>
                        <h4 className="font-display font-medium text-white text-base">{testimonials[activeTestimonial].author}</h4>
                        <p className="text-xs text-[#A1A1A6] font-mono">{testimonials[activeTestimonial].role} @ <span className="text-primary">{testimonials[activeTestimonial].agency}</span></p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination dots */}
            <div className="flex justify-center gap-2 mt-6" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  role="tab"
                  aria-selected={idx === activeTestimonial}
                  aria-label={`Testimonial ${idx + 1}`}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`transition-all duration-300 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
                    idx === activeTestimonial
                      ? "w-6 h-2 bg-primary"
                      : "w-2 h-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

          </div>
        </section>

        {/* 7. ELITE ACCESS — Electric Border Card */}
        <section className="py-24 px-6 bg-bg-dark border-t border-white/[0.04] flex flex-col items-center">
          <div className="text-center mb-12 space-y-3">
            <span className="font-mono text-xs text-primary uppercase tracking-widest">
              ( ELITE ACCESS )
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
              Work With Us Directly.
            </h2>
            <p className="text-[#A1A1A6] font-light text-sm max-w-md mx-auto">
              A strictly limited engagement model for serious design studios ready to scale.
            </p>
          </div>

          <div className="electric-card-wrapper">
            {/* Hidden SVG filter — no layout impact */}
            <svg style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
              <defs>
                <filter id="turbulent-elite" colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
                  <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise1" seed="1" />
                  <feOffset in="noise1" dx="0" dy="0" result="offsetNoise1">
                    <animate attributeName="dy" values="700; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
                  </feOffset>
                  <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise2" seed="1" />
                  <feOffset in="noise2" dx="0" dy="0" result="offsetNoise2">
                    <animate attributeName="dy" values="0; -700" dur="6s" repeatCount="indefinite" calcMode="linear" />
                  </feOffset>
                  <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise3" seed="2" />
                  <feOffset in="noise3" dx="0" dy="0" result="offsetNoise3">
                    <animate attributeName="dx" values="490; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
                  </feOffset>
                  <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise4" seed="2" />
                  <feOffset in="noise4" dx="0" dy="0" result="offsetNoise4">
                    <animate attributeName="dx" values="0; -490" dur="6s" repeatCount="indefinite" calcMode="linear" />
                  </feOffset>
                  <feComposite in="offsetNoise1" in2="offsetNoise2" result="part1" />
                  <feComposite in="offsetNoise3" in2="offsetNoise4" result="part2" />
                  <feBlend in="part1" in2="part2" mode="color-dodge" result="combinedNoise" />
                  <feDisplacementMap in="SourceGraphic" in2="combinedNoise" scale="30" xChannelSelector="R" yChannelSelector="B" />
                </filter>
              </defs>
            </svg>

            <div className="electric-card-container">
              <div className="electric-inner">
                <div className="electric-border-outer">
                  <div className="electric-main-card" />
                </div>
                <div className="electric-glow-1" />
                <div className="electric-glow-2" />
              </div>
              <div className="electric-overlay-1" />
              <div className="electric-overlay-2" />
              <div className="electric-bg-glow" />

              {/* Card content */}
              <div className="electric-content">
                {/* Top */}
                <div className="flex flex-col px-10 pt-10 pb-4 h-full">
                  <div className="electric-badge">( INNER CIRCLE )</div>
                  <p className="font-display font-semibold text-3xl text-white mt-auto leading-tight">
                    Premium.<br />No Exceptions.
                  </p>
                </div>

                <hr className="electric-divider mx-10" />

                {/* Bottom */}
                <div className="flex flex-col px-10 pt-5 pb-10 gap-4">
                  <div className="flex items-center gap-3">
                    <DollarSign size={15} className="text-primary flex-shrink-0" />
                    <span className="text-sm text-white/90 font-light">$20,000 per project, fixed fee</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle size={15} className="text-primary flex-shrink-0" />
                    <span className="text-sm text-white/90 font-light">Guaranteed delivery within 2 weeks</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users size={15} className="text-primary flex-shrink-0" />
                    <span className="text-sm text-white/90 font-light">Maximum 5 clients per month</span>
                  </div>

                  <a
                    href="https://tally.so/r/3X70rg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 w-full h-11 rounded-full bg-primary hover:bg-secondary active:scale-[0.98] text-white font-mono text-xs font-medium tracking-wider flex items-center justify-center gap-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c1c1e]"
                    onMouseEnter={() => setCursorHovering(true)}
                    onMouseLeave={() => setCursorHovering(false)}
                  >
                    APPLY FOR ACCESS
                    <ArrowRight size={13} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. COOL RETRO CTA AT BOTTOM */}
        <section className="py-28 px-6 bg-gradient-to-b from-bg-dark to-[#0f0f11] relative overflow-hidden text-center border-t border-white/[0.04]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full filter blur-[120px] pointer-events-none" />
          
          <div className="max-w-3xl mx-auto space-y-8 relative z-20">
            <span className="font-mono text-xs text-primary uppercase tracking-widest">
              ( NEXT-PHASE ACTION CHANNELS )
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight">
              Ready to reposition your design agency outcome model?
            </h2>
            <p className="text-base md:text-xl text-[#A1A1A6] font-light max-w-2xl mx-auto leading-relaxed">
              Stop debating with low-intent commodity leads. Take command of your Pricing architecture and unlock consistent recurring revenue.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a
                href="#strategy-planner"
                className="w-full sm:w-auto h-14 px-8 rounded-full bg-primary hover:bg-secondary active:scale-[0.98] text-white font-medium text-sm flex items-center justify-center gap-2 shadow-lg transition-all hover:scale-[1.02] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-dark"
                onMouseEnter={() => setCursorHovering(true)}
                onMouseLeave={() => setCursorHovering(false)}
              >
                <span>CALCULATE SCALE CAPACITY</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="https://tally.so/r/3X70rg"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto h-14 px-8 rounded-full bg-white/5 hover:bg-white/10 text-white font-medium text-sm flex items-center justify-center gap-2 border border-white/10 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-dark"
                onMouseEnter={() => setCursorHovering(true)}
                onMouseLeave={() => setCursorHovering(false)}
              >
                <span>BOOK ADVISORY CALL</span>
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-[#0f0f11] border-t border-white/[0.04] py-16 px-6 font-mono text-xs text-[#8E8E93]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          <div className="md:col-span-4 space-y-4">
            <div className="text-primary font-bold text-lg font-display tracking-tight">
              <span className="text-white font-light">Scale</span>Agency
            </div>
            <p className="text-xs text-[#636366] max-w-xs leading-relaxed uppercase">
              The premier outcome scaling architecture system for global design agencies, boutique studios, and creative product partnerships.
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h5 className="text-[#F5F5F7] text-[10px] uppercase tracking-wider">( SYSTEMS RESOURCE )</h5>
              <ul className="space-y-2">
                <li><a href="#features" className="hover:text-white transition-colors uppercase focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/40 rounded">Core Pillars</a></li>
                <li><a href="#strategy-planner" className="hover:text-white transition-colors uppercase focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/40 rounded">Income Blueprint</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors uppercase focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/40 rounded">Partner Outcomes</a></li>
              </ul>
            </div>
            <div className="space-y-3">
              <h5 className="text-[#F5F5F7] text-[10px] uppercase tracking-wider">( ENQUIRY PROTOCOLS )</h5>
              <ul className="space-y-2">
                <li><a href="https://tally.so/r/3X70rg" className="hover:text-white transition-colors uppercase focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/40 rounded" target="_blank" rel="noopener noreferrer">Get in Touch</a></li>
                <li><a href="https://tally.so/r/3X70rg" className="hover:text-white transition-colors uppercase focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/40 rounded" target="_blank" rel="noopener noreferrer">Consult Advisory</a></li>
                <li><a href="https://tally.so/r/3X70rg" className="hover:text-white transition-colors uppercase focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/40 rounded" target="_blank" rel="noopener noreferrer">Join Network</a></li>
              </ul>
            </div>
            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h5 className="text-[#F5F5F7] text-[10px] uppercase tracking-wider">( DIGITAL STANDARDS )</h5>
              <p className="text-[#636366] leading-relaxed uppercase">
                Designed to absolute aesthetic precision. Compiles high-intent client transformations securely. Powered by Claude AI.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-white/[0.04] flex flex-col sm:flex-row justify-between items-center gap-4 text-[#636366]">
          <p>© 2026 ScaleAgency Corp. All rights reserved.</p>
          <div className="flex gap-6 uppercase">
            <a href="#" className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/40 rounded">Privacy</a>
            <a href="#" className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/40 rounded">Disclaimer</a>
            <a href="#" className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/40 rounded">Terms of Use</a>
          </div>
        </div>
      </footer>

      {/* Floating Bottom Scale CTA Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 w-[90%] max-w-md bg-bg-card/80 backdrop-blur-md rounded-full shadow-2xl p-2 pl-4 border border-white/10 flex items-center justify-between">
        <span className="text-[10px] font-mono uppercase tracking-wider text-[#A1A1A6]">
          ScaleAgency AI Engine Active
        </span>
        <a
          href="#strategy-planner"
          className="h-10 px-4 rounded-full bg-primary hover:bg-secondary text-white font-mono text-[10px] flex items-center justify-center gap-1.5 transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          onMouseEnter={() => setCursorHovering(true)}
          onMouseLeave={() => setCursorHovering(false)}
        >
          <span>SCALE</span>
          <ArrowRight size={10} />
        </a>
      </div>

    </div>
  );
}
