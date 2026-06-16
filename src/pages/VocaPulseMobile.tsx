import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { GlowCard } from "../components/GlowCard";
import { MagneticButton } from "../components/MagneticButton";
import { MiniSparkline } from "../components/MiniSparkline";
import { NoiseOverlay } from "../components/NoiseOverlay";

type Word = {
  mot: string;
  definition: string;
  exemple: string;
  theme: string;
};

const palette = {
  bgA: "#06121F",
  bgB: "#080A16",
  primary: "#00C9FF",
  accent: "#92FE9D",
  violet: "#7B1FA2",
  text: "#FFFFFF",
};

const unsplash = {
  hero:
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=80",
  campus:
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=80",
  city:
    "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=1400&q=80",
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!m) return;
    const onChange = () => setReduced(!!m.matches);
    onChange();
    m.addEventListener("change", onChange);
    return () => m.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function Icon({ name, className }: { name: "bolt" | "bell" | "map" | "spark" | "shield" | "pulse" | "dots"; className?: string }) {
  const c = className ?? "h-5 w-5";
  if (name === "dots") {
    return (
      <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.5 12a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0Zm7.1 0a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0Zm7.1 0a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (name === "bell") {
    return (
      <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 22a2.6 2.6 0 0 0 2.55-2.1h-5.1A2.6 2.6 0 0 0 12 22Zm7.1-6.2V11a7.1 7.1 0 0 0-5.1-6.8V3.1a2 2 0 1 0-4 0v1.1A7.1 7.1 0 0 0 4.9 11v4.8L3.2 17.5v1.2h17.6v-1.2l-1.7-1.7Z"
          fill="currentColor"
          opacity="0.92"
        />
      </svg>
    );
  }
  if (name === "map") {
    return (
      <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M20 4.8a1.2 1.2 0 0 0-1.3-.2l-5.3 2-7-2.3a1.2 1.2 0 0 0-1.6 1.2v13a1.2 1.2 0 0 0 .8 1.1l7 2.3a1.2 1.2 0 0 0 .8 0l6-2.2a1.2 1.2 0 0 0 .8-1.1V5.8c0-.4-.2-.8-.6-1ZM9.9 19.2l-4.2-1.4V6.2l4.2 1.4v11.6Zm6.2.3-4.2 1.6V8.1l4.2-1.6v13Z"
          fill="currentColor"
          opacity="0.92"
        />
      </svg>
    );
  }
  if (name === "bolt") {
    return (
      <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M13 2 4 14.2h7.1L10.1 22 20 9.8h-7.1L13 2Z"
          fill="currentColor"
          opacity="0.95"
        />
      </svg>
    );
  }
  if (name === "spark") {
    return (
      <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2l1.7 5.8L20 9.5l-5.3 3.3L16.4 19 12 15.7 7.6 19l1.7-6.2L4 9.5l6.3-1.7L12 2Z"
          fill="currentColor"
          opacity="0.92"
        />
      </svg>
    );
  }
  if (name === "shield") {
    return (
      <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2.6 4.5 5.8v6.6c0 5.3 3.3 8.5 7.5 9.9 4.2-1.4 7.5-4.6 7.5-9.9V5.8L12 2.6Z"
          fill="currentColor"
          opacity="0.9"
        />
        <path
          d="M10.2 12.3 8.7 10.8l-1.3 1.3 2.8 2.8 6.1-6.1-1.3-1.3-4.8 4.8Z"
          fill="currentColor"
          opacity="0.95"
        />
      </svg>
    );
  }
  return (
    <svg className={c} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.4 13.2c1.2-4.4 4.7-7.2 8.3-7.2 3.8 0 6.4 3.1 6.9 7.2.6 4.6-2.3 9.2-7 9.2-4.7 0-9.5-4-8.2-9.2Z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
  );
}

function SectionTitle({ kicker, title, subtitle }: { kicker: string; title: string; subtitle: string }) {
  return (
    <div className="mb-4">
      <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1 text-xs font-semibold tracking-wide text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
        <span className="h-1.5 w-1.5 rounded-full bg-[linear-gradient(90deg,#00C9FF,#92FE9D)]" />
        <span>{kicker}</span>
      </div>
      <h2 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl">{title}</h2>
      <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-white/70">{subtitle}</p>
    </div>
  );
}

function Segmented({ items, value, onChange }: { items: { id: string; label: string; icon?: React.ReactNode }[]; value: string; onChange: (id: string) => void }) {
  return (
    <div className="relative grid grid-cols-3 gap-1 rounded-2xl bg-white/[0.05] p-1 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
      {items.map((it) => {
        const active = it.id === value;
        return (
          <button
            key={it.id}
            type="button"
            onClick={() => onChange(it.id)}
            className={[
              "relative z-10 flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition",
              active ? "text-white" : "text-white/65 hover:text-white/85",
            ].join(" ")}
          >
            <span className={active ? "text-white" : "text-white/55"}>{it.icon}</span>
            <span>{it.label}</span>
          </button>
        );
      })}
      <motion.div
        className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-xl bg-white/[0.10] shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset]"
        animate={{
          x: value === items[0].id ? 0 : value === items[1].id ? "100%" : "200%",
        }}
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
      />
    </div>
  );
}

function StatPill({ label, value, trend }: { label: string; value: string; trend: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white/[0.04] px-4 py-3 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
      <div>
        <div className="text-[11px] font-semibold tracking-wide text-white/60">{label}</div>
        <div className="mt-1 text-sm font-bold text-white">{value}</div>
      </div>
      <div className="rounded-full bg-[linear-gradient(90deg,rgba(0,201,255,0.22),rgba(146,254,157,0.14))] px-3 py-1 text-[11px] font-semibold text-white/85 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
        {trend}
      </div>
    </div>
  );
}

function WordCard({ w, index, onSelect }: { w: Word; index: number; onSelect: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.06 * index }}
      whileHover={{ y: -2 }}
      className={[
        "group relative w-full overflow-hidden rounded-3xl p-5 text-left",
        "bg-white/[0.06] backdrop-blur-xl",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset,0_18px_70px_rgba(0,0,0,0.45)]",
        "transition-shadow hover:shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset,0_26px_95px_rgba(0,0,0,0.55)]",
      ].join(" ")}
    >
      <div className="pointer-events-none absolute -inset-24 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(closest-side,rgba(123,31,162,0.28),rgba(0,201,255,0.10),rgba(0,0,0,0))]" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-white/70 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
            <span className="h-1.5 w-1.5 rounded-full bg-[linear-gradient(90deg,#00C9FF,#92FE9D)]" />
            <span>{w.theme}</span>
          </div>
          <div className="mt-3 text-lg font-black tracking-tight text-white">
            {w.mot}
            <span className="ml-2 align-middle text-xs font-semibold text-white/55">AUJOURD’HUI</span>
          </div>
          <div className="mt-1 text-sm text-white/70">{w.definition}</div>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/[0.06] text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset]">
          <Icon name="spark" className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-4 rounded-2xl bg-black/20 px-4 py-3 text-[13px] leading-relaxed text-white/75 shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset]">
        <span className="font-semibold text-white/85">Exemple :</span>{" "}
        <span className="italic">{w.exemple}</span>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="text-[11px] font-semibold text-white/55">Glisse vers ton prochain contexte</div>
        <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-white/70 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
          <span className="h-1.5 w-1.5 rounded-full bg-[linear-gradient(90deg,#7B1FA2,#00C9FF)]" />
          <span>Notification prête</span>
        </div>
      </div>
    </motion.button>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-white/70 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
      {children}
    </span>
  );
}

export default function VocaPulseMobile() {
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start start", "end end"] });
  const s = useSpring(scrollYProgress, { stiffness: 120, damping: 22, mass: 0.4 });
  const heroY = useTransform(s, [0, 1], [0, -90]);
  const glow = useTransform(s, [0, 1], [0.7, 1]);
  const headerBg = useTransform(s, [0, 0.14], [0, 1]);

  const [tab, setTab] = useState<"trajet" | "quiz" | "progres">("trajet");
  const [selected, setSelected] = useState<number | null>(null);
  const [nav, setNav] = useState<"accueil" | "pulse" | "quiz" | "profil">("accueil");
  const [compactHeader, setCompactHeader] = useState(false);

  useMotionValueEvent(s, "change", (v) => {
    setCompactHeader(v > 0.06);
  });

  const words = useMemo<Word[]>(
    () => [
      {
        mot: "Sereine",
        definition: "Calme, apaisée, sans tension.",
        exemple: "Dans le tram de Bruxelles, je respire… ma tête devient sereine.",
        theme: "Trajet",
      },
      {
        mot: "Éloquent",
        definition: "Qui s’exprime avec aisance et impact.",
        exemple: "À l’oral, mon argumentaire devient plus éloquent à chaque quiz.",
        theme: "Université",
      },
      {
        mot: "Subtil",
        definition: "Fin, délicat, qui demande de l’attention.",
        exemple: "Le sens subtil du mot change selon la situation, et je le remarque.",
        theme: "Contexte",
      },
    ],
    []
  );

  const quiz = useMemo(
    () => [
      { q: "Choisis le sens de « serein »", a: ["Agité", "Calme", "Bruyant"], good: 1 },
      { q: "« Éloquent » se rapproche le plus de…", a: ["Persuasif", "Timide", "Discret"], good: 0 },
      { q: "« Subtil » signifie plutôt…", a: ["Évident", "Complexe", "Nuancé"], good: 2 },
    ],
    []
  );

  const progress = useMemo(
    () => ({
      streak: 12,
      motsAppris: 148,
      maitrise: 74,
      courbe: [42, 44, 46, 51, 49, 55, 60, 64, 66, 71, 74],
      revision: ["Nuancé", "Ambigu", "Impartial", "Conciliant"],
    }),
    []
  );

  const notif = useMemo(() => {
    if (tab === "trajet") {
      return {
        title: "Mot du moment · Gare Centrale",
        subtitle: "Micro-leçon contextuelle pendant ton trajet",
        tag: "Localisation douce",
        icon: <Icon name="map" className="h-5 w-5" />,
      };
    }
    if (tab === "quiz") {
      return {
        title: "Quiz éclair · 2 minutes",
        subtitle: "Renforce ta mémoire avant le prochain cours",
        tag: "Rappel intelligent",
        icon: <Icon name="bolt" className="h-5 w-5" />,
      };
    }
    return {
      title: "Progression · Objectif hebdo",
      subtitle: "Tu es à un sprint d’un nouveau record",
      tag: "Motivation",
      icon: <Icon name="pulse" className="h-5 w-5" />,
    };
  }, [tab]);

  const heroBadges = useMemo(
    () => [
      { label: "Secondaire → Université", icon: <Icon name="shield" className="h-4 w-4" /> },
      { label: "Notifications contextuelles", icon: <Icon name="bell" className="h-4 w-4" /> },
      { label: "Quiz + progression", icon: <Icon name="spark" className="h-4 w-4" /> },
    ],
    []
  );

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[radial-gradient(1200px_800px_at_20%_-10%,rgba(0,201,255,0.24),rgba(0,0,0,0)),radial-gradient(900px_600px_at_90%_10%,rgba(123,31,162,0.26),rgba(0,0,0,0)),linear-gradient(180deg,#06121F,#080A16_55%,#060711)] text-white"
      style={{ color: palette.text }}
    >
      <div className="relative mx-auto w-full max-w-[1100px] px-4 pb-20 pt-4 sm:px-6 lg:px-8">
        <motion.div
          className={[
            "sticky top-3 z-50 rounded-3xl",
            "bg-black/20 backdrop-blur-2xl",
            "shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,0_16px_70px_rgba(0,0,0,0.55)]",
          ].join(" ")}
          style={{ backgroundColor: "rgba(0,0,0,0.20)" }}
          initial={false}
          animate={{ borderRadius: compactHeader ? 22 : 26 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
        >
          <motion.div
            className="absolute inset-0 rounded-3xl"
            style={{
              background:
                "radial-gradient(120% 140% at 20% 0%, rgba(0,201,255,0.20), rgba(146,254,157,0.08) 35%, rgba(0,0,0,0) 70%)",
              opacity: headerBg,
            }}
          />
          <div className="relative flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="h-10 w-10 rounded-2xl bg-[linear-gradient(90deg,#00C9FF,#92FE9D)] p-[1px] shadow-[0_18px_60px_rgba(0,0,0,0.55)]">
                  <div className="grid h-full w-full place-items-center rounded-2xl bg-black/40">
                    <span className="text-sm font-black tracking-tight">VP</span>
                  </div>
                </div>
                <motion.div
                  className="pointer-events-none absolute -inset-2 rounded-[18px] bg-[radial-gradient(closest-side,rgba(0,201,255,0.28),rgba(0,0,0,0))]"
                  animate={reduced ? { opacity: 0.45 } : { opacity: [0.25, 0.55, 0.25] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-extrabold tracking-tight text-white">VocaPulse</div>
                <div className="truncate text-[11px] font-semibold text-white/60">
                  Apprendre partout, sans effort
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2">
                <Chip>Bruxelles</Chip>
                <Chip>Mode focus</Chip>
              </div>
              <button
                type="button"
                className="group grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.06] text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset] transition hover:bg-white/[0.09]"
                aria-label="Ouvrir les options"
              >
                <span className="transition group-hover:rotate-6">
                  <Icon name="dots" className="h-5 w-5" />
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
          <motion.div style={reduced ? undefined : { y: heroY }} className="relative">
            <div className="relative overflow-hidden rounded-[34px] bg-white/[0.05] shadow-[0_0_0_1px_rgba(255,255,255,0.09)_inset,0_28px_120px_rgba(0,0,0,0.55)]">
              <div className="absolute inset-0">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-70"
                  style={{
                    backgroundImage: `url("${unsplash.hero}")`,
                    filter: "saturate(1.08) contrast(1.02)",
                  }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.35),rgba(0,0,0,0.55),rgba(6,7,17,0.98))]" />
              </div>
              <div className="relative z-10 p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  {heroBadges.map((b) => (
                    <span
                      key={b.label}
                      className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-white/75 shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset]"
                    >
                      <span className="text-white/80">{b.icon}</span>
                      <span>{b.label}</span>
                    </span>
                  ))}
                </div>
                <h1 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-4xl">
                  Ton vocabulaire s’allume
                  <span className="block bg-[linear-gradient(90deg,#00C9FF,#92FE9D)] bg-clip-text text-transparent">
                    au rythme de ta journée.
                  </span>
                </h1>
                <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-white/75 sm:text-[15px]">
                  Des micro-notifications contextuelles, des quiz courts et un suivi qui donne envie de continuer.
                  Une expérience pensée mobile, fluide et “waouh”.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <MagneticButton ariaLabel="Démarrer une session" className="w-full text-white sm:w-auto">
                    Démarrer une session
                  </MagneticButton>
                  <button
                    type="button"
                    className="w-full rounded-2xl bg-white/[0.06] px-4 py-3 text-sm font-semibold text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset] transition hover:bg-white/[0.09] sm:w-auto"
                  >
                    Voir le mode “trajet”
                  </button>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  <StatPill label="Série" value={`${progress.streak} jours`} trend="+2 cette semaine" />
                  <StatPill label="Maîtrise" value={`${progress.maitrise}%`} trend="En hausse" />
                  <StatPill label="Mots" value={`${progress.motsAppris}`} trend="Nouveaux" />
                </div>
              </div>
              <NoiseOverlay />
            </div>
          </motion.div>

          <div className="relative">
            <GlowCard className="rounded-[34px]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-white/60">Assistant passif</div>
                  <div className="mt-1 text-lg font-extrabold tracking-tight text-white">Pulsation intelligente</div>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    Une démo visuelle de notifications et d’activités qui s’adaptent à ton contexte, sans friction.
                  </p>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/[0.06] text-white/85 shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset]">
                  <Icon name="bell" className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-5">
                <Segmented
                  items={[
                    { id: "trajet", label: "Trajet", icon: <Icon name="map" className="h-4 w-4" /> },
                    { id: "quiz", label: "Quiz", icon: <Icon name="bolt" className="h-4 w-4" /> },
                    { id: "progres", label: "Progrès", icon: <Icon name="pulse" className="h-4 w-4" /> },
                  ]}
                  value={tab}
                  onChange={(id) => setTab(id as any)}
                />
              </div>

              <motion.div
                className="mt-5 overflow-hidden rounded-3xl bg-black/20 shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset]"
                style={reduced ? undefined : { scale: glow }}
              >
                <div className="relative p-5">
                  <div className="absolute inset-0 opacity-[0.35] bg-[radial-gradient(90%_120%_at_15%_0%,rgba(0,201,255,0.26),rgba(0,0,0,0))]" />
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-white/70 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
                        <span className="text-white/80">{notif.icon}</span>
                        <span>{notif.tag}</span>
                      </div>
                      <div className="mt-3 text-base font-extrabold tracking-tight text-white">{notif.title}</div>
                      <div className="mt-1 text-sm text-white/70">{notif.subtitle}</div>
                    </div>
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.06] text-white/85 shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset]">
                      <Icon name="spark" className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3">
                    <div className="flex items-center justify-between rounded-2xl bg-white/[0.05] px-4 py-3 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
                      <div className="text-[12px] font-semibold text-white/70">Intensité d’apprentissage</div>
                      <MiniSparkline values={progress.courbe} />
                    </div>
                    <div className="flex items-center justify-between rounded-2xl bg-white/[0.05] px-4 py-3 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
                      <div>
                        <div className="text-[12px] font-semibold text-white/70">Mots à revisiter</div>
                        <div className="mt-1 flex flex-wrap gap-2">
                          {progress.revision.slice(0, 3).map((m) => (
                            <Chip key={m}>{m}</Chip>
                          ))}
                        </div>
                      </div>
                      <div className="rounded-2xl bg-[linear-gradient(90deg,rgba(0,201,255,0.22),rgba(146,254,157,0.12))] px-3 py-2 text-xs font-bold text-white/90 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
                        Focus
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </GlowCard>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
          <div className="order-2 lg:order-1">
            <SectionTitle
              kicker="Apprendre sans y penser"
              title="Notifications contextuelles, version premium"
              subtitle="Chaque micro-leçon ressemble à une carte de luxe : lisible, rapide, et conçue pour se mémoriser en mouvement."
            />

            <div className="grid gap-4">
              {words.map((w, i) => (
                <WordCard key={w.mot} w={w} index={i} onSelect={() => setSelected(i)} />
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <GlowCard className="rounded-[34px]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-white/60">Activités interactives</div>
                  <div className="mt-1 text-lg font-extrabold tracking-tight text-white">Quiz ultra-court</div>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    Trois questions, des transitions fluides, et une sensation de “jeu” sans formulaire lourd.
                  </p>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/[0.06] text-white/85 shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset]">
                  <Icon name="bolt" className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-5 grid gap-3">
                {quiz.map((q, qi) => (
                  <motion.div
                    key={q.q}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.05 * qi }}
                    className="rounded-3xl bg-black/20 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-[11px] font-semibold text-white/55">Question {qi + 1}</div>
                        <div className="mt-1 text-sm font-bold text-white">{q.q}</div>
                      </div>
                      <div className="rounded-2xl bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-white/70 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
                        10 s
                      </div>
                    </div>
                    <div className="mt-3 grid gap-2">
                      {q.a.map((a, ai) => {
                        const good = ai === q.good;
                        return (
                          <button
                            key={a}
                            type="button"
                            className={[
                              "group flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-semibold",
                              "bg-white/[0.05] text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]",
                              "transition hover:bg-white/[0.08] hover:text-white",
                            ].join(" ")}
                          >
                            <span className="line-clamp-1">{a}</span>
                            <span
                              className={[
                                "ml-3 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold",
                                good
                                  ? "bg-[linear-gradient(90deg,rgba(0,201,255,0.24),rgba(146,254,157,0.14))] text-white/90"
                                  : "bg-white/[0.06] text-white/60",
                                "shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]",
                              ].join(" ")}
                            >
                              {good ? "Idéal" : "Alternative"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div
                  className="relative overflow-hidden rounded-3xl bg-white/[0.05] p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02)), url("${unsplash.campus}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.35),rgba(0,0,0,0.78))]" />
                  <div className="relative">
                    <div className="text-xs font-semibold text-white/70">Ambiance étude</div>
                    <div className="mt-1 text-sm font-extrabold text-white">Universitaire, sans stress</div>
                    <div className="mt-2 text-[13px] leading-relaxed text-white/75">
                      Tout est pensé pour des sessions courtes entre deux cours.
                    </div>
                  </div>
                </div>
                <div
                  className="relative overflow-hidden rounded-3xl bg-white/[0.05] p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02)), url("${unsplash.city}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.30),rgba(0,0,0,0.82))]" />
                  <div className="relative">
                    <div className="text-xs font-semibold text-white/70">Ambiance trajet</div>
                    <div className="mt-1 text-sm font-extrabold text-white">Bruxelles comme terrain de jeu</div>
                    <div className="mt-2 text-[13px] leading-relaxed text-white/75">
                      Un mot au bon endroit, au bon moment, et ça reste.
                    </div>
                  </div>
                </div>
              </div>
            </GlowCard>
          </div>
        </div>

        <div className="mt-12">
          <GlowCard className="rounded-[34px]">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-xs font-semibold text-white/60">Sécurité et confiance</div>
                <div className="mt-1 text-xl font-extrabold tracking-tight text-white">Une sensation pro, sans lourdeur</div>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Démo visuelle : aucune donnée réelle. L’interface illustre une expérience fluide et crédible.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  className="rounded-2xl bg-white/[0.06] px-4 py-3 text-sm font-semibold text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset] transition hover:bg-white/[0.09]"
                >
                  Ouvrir le profil
                </button>
                <MagneticButton ariaLabel="Simuler une notification" className="text-white">
                  Simuler une notification
                </MagneticButton>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl bg-black/20 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset]">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.06] text-white/85 shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset]">
                    <Icon name="shield" className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-white">Accès sécurisé</div>
                    <div className="text-[12px] text-white/65">Design “JWT-ready” en surface</div>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl bg-black/20 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset]">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.06] text-white/85 shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset]">
                    <Icon name="map" className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-white">Contexte</div>
                    <div className="text-[12px] text-white/65">Localisation illustrée, sans tracking</div>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl bg-black/20 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset]">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.06] text-white/85 shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset]">
                    <Icon name="spark" className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-white">Micro-interactions</div>
                    <div className="text-[12px] text-white/65">Survols, ressorts, et rythme</div>
                  </div>
                </div>
              </div>
            </div>
          </GlowCard>
        </div>

        <div className="mt-12 pb-20">
          <footer className="relative overflow-hidden rounded-[34px] bg-white/[0.05] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.09)_inset,0_28px_120px_rgba(0,0,0,0.55)] sm:p-8">
            <div className="absolute inset-0 opacity-[0.55] bg-[radial-gradient(90%_140%_at_15%_0%,rgba(0,201,255,0.18),rgba(0,0,0,0)),radial-gradient(90%_140%_at_90%_30%,rgba(123,31,162,0.18),rgba(0,0,0,0))]" />
            <NoiseOverlay />
            <div className="relative grid gap-6 sm:grid-cols-2">
              <div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-2xl bg-[linear-gradient(90deg,#00C9FF,#92FE9D)] p-[1px]">
                    <div className="grid h-full w-full place-items-center rounded-2xl bg-black/45">
                      <span className="text-sm font-black">VP</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-extrabold tracking-tight text-white">VocaPulse</div>
                    <div className="text-[12px] font-semibold text-white/60">Démo frontend · apprentissage vocabulaire</div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  Une interface conçue pour capter dès la première seconde, mobile-first, avec une esthétique tech moderne.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="group inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-2 text-[12px] font-semibold text-white/75 shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset] transition hover:bg-white/[0.10]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[linear-gradient(90deg,#00C9FF,#92FE9D)]" />
                    <span className="group-hover:tracking-wide transition-all">Instagram</span>
                  </button>
                  <button
                    type="button"
                    className="group inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-2 text-[12px] font-semibold text-white/75 shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset] transition hover:bg-white/[0.10]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[linear-gradient(90deg,#7B1FA2,#00C9FF)]" />
                    <span className="group-hover:tracking-wide transition-all">TikTok</span>
                  </button>
                  <button
                    type="button"
                    className="group inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-2 text-[12px] font-semibold text-white/75 shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset] transition hover:bg-white/[0.10]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[linear-gradient(90deg,#92FE9D,#00C9FF)]" />
                    <span className="group-hover:tracking-wide transition-all">LinkedIn</span>
                  </button>
                </div>
              </div>

              <div className="grid gap-3 sm:justify-self-end sm:text-right">
                <div className="text-xs font-semibold text-white/60">Liens</div>
                <button type="button" className="text-sm font-semibold text-white/75 transition hover:text-white">
                  Mentions légales
                </button>
                <button type="button" className="text-sm font-semibold text-white/75 transition hover:text-white">
                  Confidentialité
                </button>
                <button type="button" className="text-sm font-semibold text-white/75 transition hover:text-white">
                  Accessibilité
                </button>
                <div className="pt-2 text-[12px] font-semibold text-white/55">© {new Date().getFullYear()} VocaPulse</div>
              </div>
            </div>
          </footer>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 sm:hidden">
        <div className="mx-auto max-w-[520px] rounded-[28px] bg-black/35 backdrop-blur-2xl shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset,0_20px_90px_rgba(0,0,0,0.65)]">
          <div className="grid grid-cols-4 gap-1 p-2">
            {[
              { id: "accueil", label: "Accueil", icon: <Icon name="spark" className="h-5 w-5" /> },
              { id: "pulse", label: "Pulse", icon: <Icon name="bell" className="h-5 w-5" /> },
              { id: "quiz", label: "Quiz", icon: <Icon name="bolt" className="h-5 w-5" /> },
              { id: "profil", label: "Profil", icon: <Icon name="shield" className="h-5 w-5" /> },
            ].map((it) => {
              const active = nav === it.id;
              return (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => setNav(it.id as any)}
                  className={[
                    "relative flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2",
                    "transition",
                    active ? "bg-white/[0.08] text-white" : "text-white/60 hover:text-white/85",
                  ].join(" ")}
                >
                  <span className={active ? "text-white" : "text-white/55"}>{it.icon}</span>
                  <span className="text-[11px] font-semibold">{it.label}</span>
                  {active ? (
                    <motion.span
                      layoutId="navDot"
                      className="absolute -bottom-0.5 h-1.5 w-8 rounded-full bg-[linear-gradient(90deg,#00C9FF,#92FE9D)]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selected !== null ? (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 22, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[560px] overflow-hidden rounded-[34px] bg-white/[0.08] shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset,0_40px_160px_rgba(0,0,0,0.75)]"
            >
              <div className="relative p-6">
                <div className="absolute inset-0 opacity-[0.35] bg-[radial-gradient(90%_120%_at_15%_0%,rgba(0,201,255,0.24),rgba(0,0,0,0))]" />
                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-white/60">Aperçu immersif</div>
                      <div className="mt-1 text-xl font-black tracking-tight text-white">{words[selected].mot}</div>
                      <div className="mt-2 text-sm leading-relaxed text-white/75">{words[selected].definition}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      className="grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.06] text-white/85 shadow-[0_0_0_1px_rgba(255,255,255,0.10)_inset] transition hover:bg-white/[0.10]"
                      aria-label="Fermer"
                    >
                      <span className="text-lg font-black leading-none">×</span>
                    </button>
                  </div>

                  <div className="mt-5 rounded-3xl bg-black/25 p-4 text-[13px] leading-relaxed text-white/75 shadow-[0_0_0_1px_rgba(255,255,255,0.06)_inset]">
                    <div className="font-semibold text-white/85">Mise en situation</div>
                    <div className="mt-2 italic">{words[selected].exemple}</div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-3xl bg-white/[0.05] p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
                      <div className="text-xs font-semibold text-white/60">Action</div>
                      <div className="mt-1 text-sm font-extrabold text-white">Ajouter à la révision</div>
                      <div className="mt-2 text-[13px] text-white/70">On garde le mot “chaud” jusqu’à demain.</div>
                    </div>
                    <div className="rounded-3xl bg-white/[0.05] p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
                      <div className="text-xs font-semibold text-white/60">Signal</div>
                      <div className="mt-1 text-sm font-extrabold text-white">Rappel intelligent</div>
                      <div className="mt-2 text-[13px] text-white/70">Une micro-notification au bon moment.</div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-2">
                      <Chip>Sans backend</Chip>
                      <Chip>Mobile-first</Chip>
                      <Chip>Animation fluide</Chip>
                    </div>
                    <MagneticButton ariaLabel="Continuer" className="w-full text-white sm:w-auto">
                      Continuer
                    </MagneticButton>
                  </div>
                </div>
              </div>
              <NoiseOverlay />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

