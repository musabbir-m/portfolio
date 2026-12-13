'use client';

import { motion } from 'framer-motion';
import type { MockupKind } from '@/data/projects';
import { EASE } from '@/components/section';

/**
 * Code-drawn browser-window mockups — no image files.
 * Each variant illustrates its project with divs/SVG only.
 */

function BrowserChrome({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-line bg-background px-3 py-2">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full border border-line" />
        <span className="h-2 w-2 rounded-full border border-line" />
        <span className="h-2 w-2 rounded-full border border-line" />
      </span>
      <span className="ml-2 flex-1 truncate rounded-sm bg-muted/10 px-2 py-0.5 font-mono-label text-muted normal-case">
        {title}
      </span>
    </div>
  );
}

/* 001 — Flood extent map: teal flood shape, river line, amber impact marker, legend */
function FloodMapMockup() {
  return (
    <div className="relative h-full w-full bg-background">
      <svg viewBox="0 0 400 240" className="h-full w-full" role="img" aria-label="Flood extent map with legend">
        {/* grid */}
        <g stroke="var(--line)" strokeWidth="1">
          {[1, 2, 3, 4, 5].map((i) => (
            <line key={`v${i}`} x1={i * 66} y1="0" x2={i * 66} y2="240" />
          ))}
          {[1, 2, 3].map((i) => (
            <line key={`h${i}`} x1="0" y1={i * 60} x2="400" y2={i * 60} />
          ))}
        </g>
        {/* flood extent — gently pulses */}
        <path
          className="flood-pulse"
          d="M40 200 C90 170 110 190 150 150 C190 110 180 80 240 90 C300 100 310 60 370 70 L370 130 C330 150 320 190 270 200 C220 210 200 230 150 225 C100 220 60 215 40 200 Z"
          fill="var(--teal)"
          opacity="0.6"
        />
        {/* river line */}
        <path
          d="M0 120 C80 100 140 130 210 110 C280 90 340 105 400 80"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
        />
        {/* impact-zone marker */}
        <circle cx="235" cy="140" r="6" fill="var(--amber)" />
        <circle cx="235" cy="140" r="12" fill="none" stroke="var(--amber)" strokeWidth="1.5" opacity="0.5" />
      </svg>
      {/* legend */}
      <div className="absolute bottom-3 left-3 flex flex-col gap-1.5 rounded-md border border-line bg-background/90 px-3 py-2 backdrop-blur">
        <span className="flex items-center gap-2 font-mono-label text-muted normal-case">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: 'var(--teal)' }} /> Flood extent
        </span>
        <span className="flex items-center gap-2 font-mono-label text-muted normal-case">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: 'var(--amber)' }} /> Impact zone
        </span>
        <span className="flex items-center gap-2 font-mono-label text-muted normal-case">
          <span className="h-0.5 w-2.5" style={{ background: 'var(--accent)' }} /> River
        </span>
      </div>
    </div>
  );
}

/* 002 — Agent diagram: coordinator → retrieval / analysis / report with drawing lines */
const NODES = {
  coordinator: { x: 60, y: 100, label: 'Coordinator' },
  retrieval: { x: 250, y: 40, label: 'Retrieval' },
  analysis: { x: 250, y: 120, label: 'Analysis' },
  report: { x: 250, y: 200, label: 'Report' },
} as const;

const EDGES: [keyof typeof NODES, keyof typeof NODES][] = [
  ['coordinator', 'retrieval'],
  ['coordinator', 'analysis'],
  ['coordinator', 'report'],
];

function AgentDiagramMockup() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-background">
      <svg viewBox="0 0 400 240" className="h-full w-full" role="img" aria-label="Agent coordination diagram">
        {EDGES.map(([from, to], i) => (
          <motion.line
            key={to}
            x1={NODES[from].x + 36}
            y1={NODES[from].y}
            x2={NODES[to].x - 36}
            y2={NODES[to].y}
            stroke="var(--muted)"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.15 * i }}
          />
        ))}
        {(Object.keys(NODES) as (keyof typeof NODES)[]).map((key, i) => {
          const node = NODES[key];
          const isCoordinator = key === 'coordinator';
          return (
            <g key={key}>
              <circle
                cx={node.x}
                cy={node.y}
                r="36"
                fill="none"
                stroke={isCoordinator ? 'var(--accent)' : 'var(--teal)'}
                strokeWidth="2"
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                fontSize="9"
                fontFamily="var(--font-jetbrains), monospace"
                fill="var(--ink)"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* 003 — Alumni platform: dashboard shell with profile card */
function AlumniDashboardMockup() {
  return (
    <div className="flex h-full w-full gap-3 bg-background p-4">
      {/* sidebar */}
      <div className="hidden w-1/4 flex-col gap-2 sm:flex" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`h-3 rounded-sm ${i === 0 ? 'bg-cobalt/80' : 'bg-line'}`} />
        ))}
      </div>
      {/* content */}
      <div className="flex flex-1 flex-col gap-3" aria-hidden="true">
        <div className="flex items-center gap-3 rounded-md border border-line p-3">
          <div className="h-10 w-10 rounded-full bg-teal/40" />
          <div className="flex-1">
            <div className="h-2.5 w-24 rounded-sm bg-ink/70" />
            <div className="mt-1.5 h-2 w-36 rounded-sm bg-line" />
          </div>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-3">
          <div className="rounded-md border border-line p-3">
            <div className="h-2 w-16 rounded-sm bg-line" />
            <div className="mt-2 h-6 w-10 rounded-sm bg-cobalt/70" />
          </div>
          <div className="rounded-md border border-line p-3">
            <div className="h-2 w-16 rounded-sm bg-line" />
            <div className="mt-2 h-6 w-10 rounded-sm bg-amber/70" />
          </div>
          <div className="col-span-2 rounded-md border border-line p-3">
            <div className="h-2 w-20 rounded-sm bg-line" />
            <div className="mt-2 flex gap-1.5">
              <div className="h-2 w-2/3 rounded-sm bg-line" />
              <div className="h-2 w-1/4 rounded-sm bg-line" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 004–009 — Generic website mockup for web-app projects. */
function WebAppMockup() {
  return (
    <div className="flex h-full w-full flex-col gap-3 bg-background p-4">
      {/* nav */}
      <div className="flex items-center justify-between" aria-hidden="true">
        <div className="h-2 w-10 rounded-sm bg-ink/70" />
        <div className="flex gap-2">
          <div className="h-2 w-8 rounded-sm bg-line" />
          <div className="h-2 w-8 rounded-sm bg-line" />
          <div className="h-2 w-8 rounded-sm bg-line" />
        </div>
      </div>
      {/* hero */}
      <div className="flex flex-col items-center gap-2 py-2" aria-hidden="true">
        <div className="h-3 w-2/3 rounded-sm bg-cobalt/70" />
        <div className="h-2 w-1/2 rounded-sm bg-line" />
        <div className="mt-1 flex gap-2">
          <div className="h-4 w-14 rounded-sm bg-cobalt" />
          <div className="h-4 w-14 rounded-sm border border-line" />
        </div>
      </div>
      {/* content cards */}
      <div className="grid flex-1 grid-cols-3 gap-2" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-md border border-line p-2">
            <div className="h-6 w-full rounded-sm bg-muted/15" />
            <div className="mt-1.5 h-1.5 w-3/4 rounded-sm bg-line" />
            <div className="mt-1 h-1.5 w-1/2 rounded-sm bg-line" />
          </div>
        ))}
      </div>
    </div>
  );
}

const MOCKUPS: Record<MockupKind, () => React.ReactElement> = {
  'flood-map': FloodMapMockup,
  'agent-diagram': AgentDiagramMockup,
  'alumni-dashboard': AlumniDashboardMockup,
  'web-app': WebAppMockup,
};

const MOCKUP_TITLES: Record<MockupKind, string> = {
  'flood-map': 'flood-dashboard.app / live-extent',
  'agent-diagram': 'agent-coordinator / run-42',
  'alumni-dashboard': 'alumni-platform / profile',
  'web-app': 'live-demo / home',
};

export function BrowserMockup({ kind }: { kind: MockupKind }) {
  const Mockup = MOCKUPS[kind];
  return (
    <div className="overflow-hidden rounded-lg border border-line">
      <BrowserChrome title={MOCKUP_TITLES[kind]} />
      <div className="aspect-[5/3]">
        <Mockup />
      </div>
    </div>
  );
}
