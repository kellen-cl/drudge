import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  Radio,
  ArrowRight,
  ChevronRight,
  TrendingUp,
  Zap,
  Globe,
  Clock,
  Newspaper,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const TICKER_ITEMS = [
  "DEVELOPING: Emergency summit called as tensions escalate in Eastern Europe",
  "MARKETS: Dow surges 450 points on Fed pivot signals — tech leads rally",
  "EXCLUSIVE: Tech giant confirms $40B AI investment — biggest in history",
  "BREAKING: Senate passes sweeping border security legislation 68–31",
  "LIVE: White House press conference scheduled for 5PM ET today",
];

const HERO = {
  label: "BREAKING",
  category: "WORLD AFFAIRS",
  time: "12 minutes ago",
  headline: "World Leaders Gather for Emergency Climate Summit as Deadline Looms",
  sub: "Unprecedented coalition of 140 nations convenes in Geneva as scientists warn of irreversible tipping points within 18 months. All eyes on US–China joint agreement.",
};

const TOP_STORIES = [
  {
    num: "01",
    category: "ECONOMY",
    title: "Federal Reserve Signals Three Rate Cuts Ahead of Election Cycle",
    time: "1h ago",
    hot: true,
  },
  {
    num: "02",
    category: "TECHNOLOGY",
    title: "Congress Moves to Regulate AI After Landmark Senate Hearing",
    time: "2h ago",
    hot: true,
  },
  {
    num: "03",
    category: "DEFENSE",
    title: "Pentagon Confirms Hypersonic Weapons Program Full Deployment",
    time: "3h ago",
    hot: false,
  },
  {
    num: "04",
    category: "HEALTH",
    title: "WHO Declares New Respiratory Virus Under Emergency Watch",
    time: "4h ago",
    hot: false,
  },
  {
    num: "05",
    category: "ENERGY",
    title: "OPEC Announces Surprise Production Cut — Oil Surges 8%",
    time: "5h ago",
    hot: false,
  },
];

const LIVE_UPDATES = [
  {
    time: "16:47",
    text: "Secretary of State arrives in Geneva for emergency bilateral talks with Chinese delegation",
  },
  {
    time: "16:23",
    text: "Carbon neutrality deadline moved up to 2040 in leaked draft agreement circulating among delegations",
  },
  {
    time: "15:58",
    text: "China and US issue rare joint statement committing to emission reduction targets",
  },
  {
    time: "15:31",
    text: "Protests forming outside summit venue; Swiss police deploy crowd control units",
  },
  {
    time: "15:02",
    text: "Draft agreement text leaked to press — key concessions from G7 nations emerging",
  },
];

const STATS = [
  {
    value: "140+",
    label: "Nations Present",
    desc: "National delegations represented in Geneva",
  },
  {
    value: "72h",
    label: "Hours of Coverage",
    desc: "Uninterrupted live global reporting",
  },
  {
    value: "2,841",
    label: "Stories Filed",
    desc: "Across all major wire services today",
  },
];

const CATEGORIES = [
  {
    name: "WORLD",
    count: "847",
    desc: "International affairs & diplomacy",
    Icon: Globe,
  },
  {
    name: "TECH",
    count: "412",
    desc: "Silicon Valley to Washington",
    Icon: Zap,
  },
  {
    name: "MARKETS",
    count: "631",
    desc: "Finance, equities & economy",
    Icon: TrendingUp,
  },
  {
    name: "POLITICS",
    count: "1,204",
    desc: "Capitol Hill & White House",
    Icon: Radio,
  },
];

const MARQUEE_WORDS = [
  "WORLD",
  "POLITICS",
  "MARKETS",
  "TECHNOLOGY",
  "CULTURE",
  "SCIENCE",
  "DEFENSE",
  "ENERGY",
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="text-[10px] font-black tracking-[0.3em] text-[#3d5af1] mb-4">
      {children}
    </div>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -999, y: -999 });
  const [navScrolled, setNavScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.18], [0, -60]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 80);
    const tick = () =>
      setCurrentTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          timeZoneName: "short",
        })
      );
    tick();
    const interval = setInterval(tick, 30000);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const onMouse = (e: MouseEvent) =>
      setMousePos({ x: e.clientX, y: e.clientY });
    const onScroll = () => setNavScrolled(window.scrollY > 50);
    window.addEventListener("mousemove", onMouse);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const heroWords = HERO.headline.split(" ");
  const heroLines: string[][] = [];
  for (let i = 0; i < heroWords.length; i += 5) {
    heroLines.push(heroWords.slice(i, i + 5));
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* ── Cursor glow ─────────────────────────────────────────── */}
      <div
        className="fixed pointer-events-none z-[100] rounded-full"
        style={{
          width: 380,
          height: 380,
          left: mousePos.x - 190,
          top: mousePos.y - 190,
          background:
            "radial-gradient(circle, rgba(61,90,241,0.07) 0%, transparent 68%)",
          transition: "left 0.12s ease-out, top 0.12s ease-out",
        }}
      />

      {/* ── Ambient glow layers ─────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 left-1/4 w-[700px] h-[700px] rounded-full opacity-[0.035]"
          style={{
            background:
              "radial-gradient(circle, #3d5af1 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-[60vh] right-0 w-[500px] h-[500px] rounded-full opacity-[0.025]"
          style={{
            background:
              "radial-gradient(circle, #7c6cf5 0%, transparent 70%)",
          }}
        />
      </div>

      {/* ── Navigation ──────────────────────────────────────────── */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          navScrolled
            ? "bg-[#08080d]/90 backdrop-blur-2xl border-b border-white/[0.06]"
            : ""
        }`}
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center justify-between px-8 md:px-14 py-5">
          {/* Wordmark */}
          <div className="flex items-center gap-3">
            <motion.div
              className="flex items-center gap-2.5"
              whileHover={{ scale: 1.02 }}
            >
              <Newspaper className="w-5 h-5 text-[#3d5af1]" />
              <span
                className="text-xl font-black tracking-[0.22em] text-foreground"
                style={{ fontFamily: "var(--font-display)" }}
              >
                WIRE
              </span>
            </motion.div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 border border-[#3d5af1]/30 rounded-full ml-1">
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-red-500"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ repeat: Infinity, duration: 1.4 }}
              />
              <span className="text-[9px] font-black tracking-[0.2em] text-[#3d5af1]">
                LIVE
              </span>
            </div>
          </div>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-10">
            {["WORLD", "POLITICS", "MARKETS", "TECH", "OPINION"].map(
              (item, i) => (
                <motion.button
                  key={item}
                  className="relative group text-[10px] font-black tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.07 }}
                >
                  {item}
                  <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-[#3d5af1] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                </motion.button>
              )
            )}
          </div>

          {/* Clock */}
          <motion.div
            className="flex items-center gap-1.5 text-xs text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <Clock className="w-3.5 h-3.5" />
            <span className="tabular-nums font-medium">{currentTime}</span>
          </motion.div>
        </div>
      </motion.nav>

      {/* ── Breaking ticker ──────────────────────────────────────── */}
      <motion.div
        className="fixed top-[73px] left-0 right-0 z-40 overflow-hidden bg-[#3d5af1] text-white"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <div className="flex items-center h-9">
          <div className="shrink-0 flex items-center gap-2 px-5 border-r border-white/20 h-full">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-red-300"
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
            />
            <span className="text-[9px] font-black tracking-[0.25em]">
              BREAKING
            </span>
          </div>
          <div className="overflow-hidden flex-1">
            <motion.div
              className="flex gap-14 whitespace-nowrap py-2 px-6"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, duration: 38, ease: "linear" }}
            >
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                <span
                  key={i}
                  className="text-[11px] font-medium tracking-wide flex items-center gap-2.5"
                >
                  <span className="w-0.5 h-3 bg-white/30 rounded-full" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ══════════════════════════════════════════════════════════
          SECTION 1 — HERO
      ══════════════════════════════════════════════════════════ */}
      <motion.section
        className="min-h-screen flex flex-col justify-end pb-24 pt-40 px-8 md:px-14 lg:px-20 relative"
        style={{ opacity: heroOpacity, y: heroY }}
      >
        {/* Subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "90px 90px",
          }}
        />

        <div className="relative max-w-6xl">
          {/* Category + time badge */}
          <motion.div
            className="flex items-center gap-3 mb-8 flex-wrap"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.85, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-2 px-3 py-1.5 border border-red-500/40 rounded-full">
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-red-500"
                animate={{ scale: [1, 1.35, 1] }}
                transition={{ repeat: Infinity, duration: 1.1 }}
              />
              <span className="text-[9px] font-black tracking-[0.22em] text-red-400">
                {HERO.label}
              </span>
            </div>
            <span className="text-[10px] font-bold tracking-[0.18em] text-muted-foreground uppercase">
              {HERO.category}
            </span>
            <span className="text-muted-foreground opacity-30">·</span>
            <span className="text-xs text-muted-foreground">{HERO.time}</span>
          </motion.div>

          {/* Headline — line-by-line reveal */}
          <div className="mb-8">
            {heroLines.map((line, li) => (
              <div key={li} className="overflow-hidden leading-none mb-1">
                <motion.h1
                  className="text-[clamp(2.4rem,7vw,6rem)] font-black leading-[0.92] tracking-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    delay: 1.05 + li * 0.13,
                    duration: 0.85,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {line.join(" ")}
                </motion.h1>
              </div>
            ))}
          </div>

          {/* Subtext */}
          <motion.p
            className="text-base md:text-lg text-muted-foreground max-w-2xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
          >
            {HERO.sub}
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex items-center gap-4 flex-wrap"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.82, duration: 0.7 }}
          >
            <motion.button
              className="group flex items-center gap-3 px-7 py-3.5 bg-foreground text-background text-xs font-black tracking-[0.15em] rounded-full"
              whileHover={{
                scale: 1.03,
                boxShadow: "0 0 50px rgba(240,237,232,0.12)",
              }}
              whileTap={{ scale: 0.97 }}
            >
              READ FULL STORY
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              className="flex items-center gap-2 px-7 py-3.5 border border-white/10 text-xs font-bold tracking-[0.15em] rounded-full hover:border-white/25 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              FOLLOW STORY
            </motion.button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-12 right-14 flex flex-col items-center gap-3 opacity-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 2.4 }}
        >
          <motion.div
            className="w-px h-14 bg-gradient-to-b from-transparent via-foreground to-transparent"
            animate={{ scaleY: [1, 0.5, 1], opacity: [0.4, 0.9, 0.4] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          />
          <span
            className="text-[8px] tracking-[0.4em] text-muted-foreground"
            style={{ writingMode: "vertical-rl" }}
          >
            SCROLL
          </span>
        </motion.div>
      </motion.section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 2 — TOP STORIES
      ══════════════════════════════════════════════════════════ */}
      <section className="min-h-screen flex items-center px-8 md:px-14 lg:px-20 py-28 relative">
        {/* Divider line across top */}
        <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-start">
          {/* Left sticky */}
          <div className="lg:sticky lg:top-36">
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            >
              <SectionLabel>TODAY'S EDITION</SectionLabel>
              <h2
                className="text-[clamp(2.2rem,4.5vw,3.8rem)] font-black leading-[0.95] tracking-tight mb-8"
                style={{ fontFamily: "var(--font-display)" }}
              >
                The headlines
                <br />
                <span className="text-muted-foreground">that demand</span>
                <br />
                your attention.
              </h2>
              <p className="text-muted-foreground leading-relaxed max-w-xs text-sm">
                Curated from thousands of sources. Filtered for significance.
                Delivered without noise.
              </p>
            </motion.div>
          </div>

          {/* Right: story list */}
          <div>
            {TOP_STORIES.map((story, i) => (
              <motion.article
                key={i}
                className="group relative border-t border-white/[0.06] py-7 cursor-pointer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  delay: i * 0.09,
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ x: 6 }}
              >
                {/* Left accent line */}
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#3d5af1] scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />

                <div className="flex items-start gap-5 pl-0 group-hover:pl-4 transition-all duration-300">
                  <span className="text-[10px] font-black text-white/15 tabular-nums mt-1.5 shrink-0">
                    {story.num}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2.5 mb-2.5 flex-wrap">
                      <span className="text-[9px] font-black tracking-[0.18em] text-[#3d5af1]">
                        {story.category}
                      </span>
                      {story.hot && (
                        <span className="text-[8px] font-black tracking-wider px-2 py-0.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-full">
                          HOT
                        </span>
                      )}
                      <span className="text-xs text-muted-foreground ml-auto">
                        {story.time}
                      </span>
                    </div>
                    <h3
                      className="text-base font-bold leading-snug group-hover:text-[#3d5af1] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {story.title}
                    </h3>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all mt-1.5 shrink-0" />
                </div>
              </motion.article>
            ))}

            {/* Last border + CTA */}
            <motion.div
              className="border-t border-white/[0.06] pt-7"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55 }}
            >
              <button className="group flex items-center gap-2 text-[10px] font-black tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors">
                ALL HEADLINES
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 3 — LIVE UPDATES + STATS
      ══════════════════════════════════════════════════════════ */}
      <section className="min-h-screen flex items-center px-8 md:px-14 lg:px-20 py-28 relative">
        <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        <div className="absolute right-[-10vw] top-[20%] w-[600px] h-[600px] rounded-full opacity-[0.03] pointer-events-none" style={{ background: "radial-gradient(circle, #7c6cf5 0%, transparent 70%)" }} />

        <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-5 gap-20 items-start">
          {/* Left: live timeline */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3 mb-8">
                <motion.div
                  className="w-2 h-2 rounded-full bg-red-500"
                  animate={{ opacity: [1, 0.35, 1] }}
                  transition={{ repeat: Infinity, duration: 1.4 }}
                />
                <span className="text-[9px] font-black tracking-[0.3em] text-red-400">
                  LIVE UPDATES
                </span>
              </div>

              <h2
                className="text-[clamp(2rem,4vw,3.5rem)] font-black leading-[0.95] tracking-tight mb-14"
                style={{ fontFamily: "var(--font-display)" }}
              >
                The story is
                <br />
                <span className="text-muted-foreground">still developing.</span>
              </h2>

              {/* Timeline */}
              <div className="relative">
                <div className="absolute left-[4.2rem] top-0 bottom-0 w-px bg-white/[0.06]" />
                {LIVE_UPDATES.map((update, i) => (
                  <motion.div
                    key={i}
                    className="flex gap-8 pb-9 relative"
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ delay: i * 0.1, duration: 0.65 }}
                  >
                    <div className="w-16 shrink-0 text-right relative pt-0.5">
                      <span className="text-[11px] font-bold tabular-nums text-[#3d5af1]">
                        {update.time}
                      </span>
                      <span className="absolute -right-[0.95rem] top-[0.35rem] w-2 h-2 rounded-full border-2 border-[#3d5af1] bg-background" />
                    </div>
                    <div className="pl-7">
                      <p className="text-sm leading-relaxed text-foreground/75">
                        {update.text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: stat cards */}
          <div className="lg:col-span-2 space-y-4 lg:pt-2">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionLabel>COVERAGE STATS</SectionLabel>
            </motion.div>
            {STATS.map((stat, i) => (
              <motion.div
                key={i}
                className="group p-6 rounded-2xl border border-white/[0.06] bg-[#0e0f1a]/60 backdrop-blur-sm cursor-pointer"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.13, duration: 0.6 }}
                whileHover={{
                  y: -5,
                  borderColor: "rgba(61,90,241,0.25)",
                  boxShadow: "0 24px 48px rgba(0,0,0,0.35), 0 0 0 1px rgba(61,90,241,0.1)",
                }}
              >
                <div
                  className="text-4xl font-black text-foreground mb-1"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {stat.value}
                </div>
                <div className="text-[9px] font-black tracking-[0.18em] text-[#3d5af1] mb-2">
                  {stat.label}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {stat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 4 — CATEGORIES
      ══════════════════════════════════════════════════════════ */}
      <section className="py-32 px-8 md:px-14 lg:px-20 relative">
        <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
          >
            <SectionLabel>EXPLORE</SectionLabel>
            <h2
              className="text-[clamp(2rem,4vw,3.5rem)] font-black leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              The beats that matter.
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map(({ name, count, desc, Icon }, i) => (
              <motion.div
                key={name}
                className="group relative overflow-hidden p-8 rounded-2xl border border-white/[0.06] bg-[#0e0f1a]/40 backdrop-blur-sm cursor-pointer"
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.75,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  y: -8,
                  borderColor: "rgba(61,90,241,0.28)",
                  boxShadow:
                    "0 32px 64px rgba(0,0,0,0.4), 0 0 80px rgba(61,90,241,0.05)",
                }}
              >
                {/* Hover fill */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#3d5af1]/6 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative">
                  <Icon className="w-8 h-8 text-[#3d5af1] mb-9" />
                  <div className="text-[9px] font-black tracking-[0.22em] text-muted-foreground mb-2">
                    {name}
                  </div>
                  <div
                    className="text-4xl font-black text-foreground mb-3"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {count}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-8">
                    {desc}
                  </p>
                  <div className="flex items-center gap-1.5 text-[#3d5af1] text-[9px] font-black tracking-[0.18em] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    EXPLORE
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 5 — MARQUEE + SUBSCRIBE
      ══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-t border-white/[0.06]">
        {/* Large kinetic marquee */}
        <div className="py-16 overflow-hidden">
          <motion.div
            className="flex gap-12 whitespace-nowrap select-none"
            style={{ fontFamily: "var(--font-display)" }}
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
          >
            {[...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS].map(
              (word, i) => (
                <span
                  key={i}
                  className="text-[clamp(4rem,10vw,8rem)] font-black leading-none text-white/[0.04] tracking-tight"
                >
                  {word} ·
                </span>
              )
            )}
          </motion.div>
        </div>

        {/* Subscribe overlay */}
        <div className="relative -mt-4 pb-32 px-8 md:px-14 lg:px-20 text-center">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background pointer-events-none" />
          <div className="relative max-w-2xl mx-auto">
            <motion.h2
              className="text-[clamp(2rem,5vw,4rem)] font-black tracking-tight mb-5"
              style={{ fontFamily: "var(--font-display)" }}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85 }}
            >
              Stay ahead of the story.
            </motion.h2>
            <motion.p
              className="text-muted-foreground text-lg max-w-sm mx-auto mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Wire delivers breaking news the moment it breaks. No clutter. No
              noise. Just signal.
            </motion.p>
            <motion.div
              className="flex items-center justify-center gap-3 flex-wrap"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <motion.button
                className="flex items-center gap-2.5 px-8 py-4 bg-foreground text-background text-xs font-black tracking-[0.18em] rounded-full"
                whileHover={{
                  scale: 1.04,
                  boxShadow: "0 0 60px rgba(240,237,232,0.14)",
                }}
                whileTap={{ scale: 0.96 }}
              >
                
                
                SUBSCRIBE FREE
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                className="px-8 py-4 border border-white/10 text-xs font-bold tracking-[0.15em] rounded-full hover:border-white/22 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                SIGN IN
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer className="border-t border-white/[0.06] px-8 md:px-14 py-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Newspaper className="w-4 h-4 text-[#3d5af1]" />
            <span
              className="text-lg font-black tracking-[0.22em]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              WIRE
            </span>
            <span className="text-xs text-muted-foreground">
              Independent. Unfiltered. Live.
            </span>
          </div>
          <div className="flex gap-8">
            {["ABOUT", "CONTACT", "PRIVACY", "TERMS", "RSS"].map((link) => (
              <button
                key={link}
                className="text-[9px] font-black tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
              >
                {link}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            © 2026 WIRE. All rights reserved.
          </p>
        </div>
      </footer>

      {/* ── Load screen ─────────────────────────────────────────── */}
      {!isLoaded && (
        <motion.div
          className="fixed inset-0 z-[200] bg-background flex items-center justify-center"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0, pointerEvents: "none" as const }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-3"
          >
            <span
              className="text-4xl font-black tracking-[0.3em] text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              WIRE
            </span>
            <div className="w-6 h-px bg-[#3d5af1]" />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
