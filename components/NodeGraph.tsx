"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Leaf = { label: string };
type Branch = { label: string; x: number; y: number; leaves: Leaf[] };

const BRANCHES: Branch[] = [
  {
    label: "BACKEND",
    x: 300,
    y: 130,
    leaves: [{ label: "FastAPI" }, { label: "PostgreSQL" }],
  },
  {
    label: "FRONTEND & MOBILE",
    x: 610,
    y: 260,
    leaves: [{ label: "React" }, { label: "React Native" }],
  },
  {
    label: "AI & DATA",
    x: 920,
    y: 130,
    leaves: [{ label: "LangGraph" }, { label: "pgvector" }],
  },
  {
    label: "INFRA",
    x: 1230,
    y: 260,
    leaves: [{ label: "AWS Lambda" }, { label: "Terraform" }],
  },
];

const ROOT = { x: 50, y: 195 };
const LEAF_DY = [-85, 85];

type Hover = { branch: number; leaf: number | null } | null;

export default function NodeGraph() {
  const reduceMotion = useReducedMotion();
  const [hover, setHover] = useState<Hover>(null);

  const edgePath = (x1: number, y1: number, x2: number, y2: number) => {
    const midX = x1 + (x2 - x1) / 2;
    return `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
  };

  const edgeVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (delay: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: { pathLength: { duration: 0.7, delay, ease: "easeInOut" }, opacity: { duration: 0.2, delay } },
    }),
  };

  const nodeVariants = {
    hidden: { opacity: 0, scale: 0.6 },
    visible: (delay: number) => ({
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, delay, ease: "easeOut" },
    }),
  };

  const initial = reduceMotion ? "visible" : "hidden";

  const rootEdgeOpacity = (bi: number) => {
    if (!hover) return 0.45;
    return hover.branch === bi ? 0.9 : 0.12;
  };
  const leafEdgeOpacity = (bi: number, li: number) => {
    if (!hover) return 0.3;
    if (hover.branch !== bi) return 0.06;
    if (hover.leaf === null) return 0.7;
    return hover.leaf === li ? 0.95 : 0.15;
  };
  const branchDim = (bi: number) => (hover && hover.branch !== bi ? 0.35 : 1);
  const leafDim = (bi: number, li: number) => {
    if (!hover || hover.branch !== bi) return hover ? 0.3 : 1;
    if (hover.leaf === null) return 1;
    return hover.leaf === li ? 1 : 0.4;
  };

  return (
    <>
      {/* Desktop / tablet: full wide diagram */}
      <div className="hidden sm:block">
        <svg
          viewBox="0 0 1320 400"
          className="h-auto w-full"
          role="img"
          aria-label="Diagram: Yaksh Patel connected to four practice areas — Backend, Frontend & Mobile, AI & Data, and Infrastructure — each branching into the tools he builds with."
        >
          <defs>
            <radialGradient id="rootGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--signal)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--signal)" stopOpacity="0" />
            </radialGradient>
            <pattern id="dotGrid" width="26" height="26" patternUnits="userSpaceOnUse">
              <circle cx="1.6" cy="1.6" r="1.6" fill="var(--line-strong)" />
            </pattern>
          </defs>

          <rect x="0" y="0" width="1320" height="400" fill="url(#dotGrid)" opacity="0.85" />

          {/* root glow */}
          <circle
            cx={ROOT.x}
            cy={ROOT.y}
            r={110}
            fill="url(#rootGlow)"
            className={reduceMotion ? undefined : "animate-pulse-glow"}
          />

          {/* root -> branch edges */}
          {BRANCHES.map((b, i) => (
            <motion.path
              key={`root-edge-${b.label}`}
              d={edgePath(ROOT.x + 30, ROOT.y, b.x - 62, b.y)}
              fill="none"
              stroke="var(--edge)"
              strokeWidth={1.5}
              style={{ opacity: rootEdgeOpacity(i), transition: "opacity 0.25s ease" }}
              variants={edgeVariants}
              initial={initial}
              animate="visible"
              custom={0.15 + i * 0.08}
            />
          ))}

          {/* branch -> leaf edges */}
          {BRANCHES.map((b, bi) =>
            b.leaves.map((leaf, li) => (
              <motion.path
                key={`branch-edge-${b.label}-${leaf.label}`}
                d={`M ${b.x} ${b.y + (li === 0 ? -19 : 19)} C ${b.x} ${b.y + LEAF_DY[li] * 0.5}, ${b.x} ${
                  b.y + LEAF_DY[li] * 0.5
                }, ${b.x} ${b.y + LEAF_DY[li] + (li === 0 ? 14 : -14)}`}
                fill="none"
                stroke="var(--edge)"
                strokeWidth={1.25}
                style={{ opacity: leafEdgeOpacity(bi, li), transition: "opacity 0.25s ease" }}
                variants={edgeVariants}
                initial={initial}
                animate="visible"
                custom={0.55 + bi * 0.08 + li * 0.05}
              />
            ))
          )}

          {/* root node */}
          <motion.g variants={nodeVariants} initial={initial} animate="visible" custom={0}>
            <circle cx={ROOT.x} cy={ROOT.y} r={30} fill="var(--signal)" />
            <text
              x={ROOT.x}
              y={ROOT.y + 5}
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize={13}
              fontWeight={600}
              fill="var(--ink)"
            >
              YP
            </text>
          </motion.g>

          {/* branch nodes */}
          {BRANCHES.map((b, i) => {
            const w = b.label.length * 7.6 + 44;
            return (
              <motion.g
                key={`branch-${b.label}`}
                variants={nodeVariants}
                initial={initial}
                animate="visible"
                custom={0.15 + i * 0.08}
                style={{ opacity: branchDim(i), transition: "opacity 0.25s ease", cursor: "pointer" }}
                onMouseEnter={() => setHover({ branch: i, leaf: null })}
                onMouseLeave={() => setHover(null)}
                tabIndex={0}
                onFocus={() => setHover({ branch: i, leaf: null })}
                onBlur={() => setHover(null)}
              >
                <rect
                  x={b.x - w / 2}
                  y={b.y - 18}
                  width={w}
                  height={36}
                  rx={5}
                  fill="var(--panel-raised)"
                  stroke="var(--edge)"
                  strokeOpacity={hover && hover.branch === i ? 0.95 : 0.5}
                />
                <circle cx={b.x - w / 2 + 16} cy={b.y} r={3} fill="var(--signal)" />
                <text
                  x={b.x - w / 2 + 30}
                  y={b.y + 5}
                  textAnchor="start"
                  fontFamily="var(--font-mono)"
                  fontSize={12}
                  fontWeight={600}
                  letterSpacing="0.06em"
                  fill="var(--paper)"
                >
                  {b.label}
                </text>
              </motion.g>
            );
          })}

          {/* leaf nodes */}
          {BRANCHES.map((b, bi) =>
            b.leaves.map((leaf, li) => {
              const y = b.y + LEAF_DY[li];
              const w = leaf.label.length * 7.2 + 28;
              return (
                <motion.g
                  key={`leaf-${b.label}-${leaf.label}`}
                  variants={nodeVariants}
                  initial={initial}
                  animate="visible"
                  custom={0.55 + bi * 0.08 + li * 0.05}
                  style={{ opacity: leafDim(bi, li), transition: "opacity 0.25s ease", cursor: "default" }}
                  onMouseEnter={() => setHover({ branch: bi, leaf: li })}
                  onMouseLeave={() => setHover({ branch: bi, leaf: null })}
                >
                  <rect
                    x={b.x - w / 2}
                    y={y - 14}
                    width={w}
                    height={28}
                    rx={14}
                    fill="var(--panel)"
                    stroke={hover && hover.branch === bi && hover.leaf === li ? "var(--signal)" : "var(--line-strong)"}
                  />
                  <text
                    x={b.x}
                    y={y + 4}
                    textAnchor="middle"
                    fontFamily="var(--font-mono)"
                    fontSize={11}
                    fill={hover && hover.branch === bi && hover.leaf === li ? "var(--paper)" : "var(--muted)"}
                  >
                    {leaf.label}
                  </text>
                </motion.g>
              );
            })
          )}
        </svg>
      </div>

      {/* Mobile: compact vertical spine, no horizontal scroll */}
      <div className="flex flex-col items-center sm:hidden">
        <motion.div
          initial={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-signal"
        >
          <span className={`absolute inset-[-18px] rounded-full bg-signal/25 blur-md ${reduceMotion ? "" : "animate-pulse-glow"}`} />
          <span className="relative font-mono text-sm font-semibold text-ink">YP</span>
        </motion.div>

        <div className="relative mt-2 w-full max-w-xs">
          <motion.div
            initial={reduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeInOut" }}
            style={{ transformOrigin: "top" }}
            className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-edge/35"
          />

          <div className="relative flex flex-col gap-9 pt-8">
            {BRANCHES.map((b, i) => (
              <motion.div
                key={b.label}
                initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3 + i * 0.14, ease: "easeOut" }}
                className="flex flex-col items-center gap-3 text-center"
              >
                <span className="relative z-10 h-2.5 w-2.5 rounded-full bg-signal ring-4 ring-ink" />
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-paper">{b.label}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {b.leaves.map((leaf, li) => (
                    <motion.span
                      key={leaf.label}
                      initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.42 + i * 0.14 + li * 0.06, ease: "easeOut" }}
                      className="rounded-full border border-line-strong px-3 py-1 font-mono text-[11px] text-muted"
                    >
                      {leaf.label}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
