import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Map } from 'lucide-react'

// ─── Zone data ─────────────────────────────────────────────────────────────

interface Zone {
  id: string
  name: string
  subtitle: string
  description: string
  color: string
  capabilities: string[]
  points: string
}

const ZONES: Zone[] = [
  {
    id: 'strategy',
    name: 'Strategy Kingdom',
    subtitle: 'Direction, positioning & annual planning',
    description:
      'Where marketing direction is set. Covers brand positioning, GTM strategy, ICP definition, competitive intelligence, and annual planning cadence.',
    color: '#10b981',
    capabilities: [
      'Brand Positioning & Messaging',
      'Go-To-Market Planning',
      'ICP & Audience Definition',
      'Competitive Intelligence',
      'Annual Marketing Planning',
    ],
    points: '180,20 520,20 560,180 480,360 200,380 80,220',
  },
  {
    id: 'pipeline',
    name: 'Pipeline Peninsula',
    subtitle: 'Demand gen, ABM & lead flow',
    description:
      'Where revenue pipeline is built and managed. Covers demand generation, ABM programs, lead scoring, campaign execution, and MQL-to-SQL conversion.',
    color: '#3b82f6',
    capabilities: [
      'Demand Generation Programs',
      'Account-Based Marketing',
      'Lead Scoring & Qualification',
      'Campaign Execution',
      'Pipeline Forecasting',
    ],
    points: '820,20 1200,20 1300,200 1240,380 900,360 780,180',
  },
  {
    id: 'data',
    name: 'Data & Intelligence Center',
    subtitle: 'Analytics, attribution & martech',
    description:
      'Where decisions get made with confidence. Covers marketing analytics, attribution modeling, martech stack management, data quality, and performance reporting.',
    color: '#8b5cf6',
    capabilities: [
      'Marketing Analytics & Reporting',
      'Attribution Modeling',
      'MarTech Stack Management',
      'Data Quality & Governance',
      'Dashboard & BI Infrastructure',
    ],
    points: '60,440 420,400 500,560 440,740 160,780 20,620',
  },
  {
    id: 'execution',
    name: 'Execution District',
    subtitle: 'Content, channels & campaign ops',
    description:
      'Where strategy becomes output. Covers content production, channel management, creative operations, campaign trafficking, and marketing calendar governance.',
    color: '#f59e0b',
    capabilities: [
      'Content Strategy & Production',
      'Channel Management',
      'Creative Operations',
      'Campaign Trafficking & QA',
      'Editorial Calendar Governance',
    ],
    points: '980,400 1340,380 1456,540 1400,760 1060,780 880,600',
  },
  {
    id: 'alignment',
    name: 'Alignment Commons',
    subtitle: 'Sales alignment, RevOps & governance',
    description:
      'Where marketing connects to the rest of the business. Covers sales-marketing alignment, RevOps, budget governance, team structure, and shared KPI frameworks.',
    color: '#ef4444',
    capabilities: [
      'Sales & Marketing Alignment',
      'Revenue Operations (RevOps)',
      'Budget Planning & Governance',
      'Team Structure & Hiring',
      'Shared KPIs & SLAs',
    ],
    points: '500,300 960,300 1000,500 920,640 540,640 460,500',
  },
]

// ─── localStorage helper ───────────────────────────────────────────────────

function readZoneScore(zoneId: string): number | null {
  try {
    const raw = localStorage.getItem(`marketingWorld.zone.${zoneId}.score`)
    if (!raw) return null
    const n = Number(raw)
    return isNaN(n) ? null : n
  } catch {
    return null
  }
}

// ─── Welcome panel ─────────────────────────────────────────────────────────

function WelcomePanel() {
  return (
    <div className="flex flex-col p-6">
      <div className="flex flex-col items-center py-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-elevated">
          <Map className="h-6 w-6 text-text-muted" />
        </div>
        <h2 className="mt-4 text-2xl font-bold text-text-primary">Marketing World</h2>
        <p className="mt-2 max-w-xs text-sm text-text-secondary">
          Select any zone on the map to begin your capability assessment.
        </p>
      </div>

      <div className="mt-2 space-y-1">
        {ZONES.map((zone) => (
          <div
            key={zone.id}
            className="flex items-center justify-between rounded-lg px-3 py-2.5"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
                style={{ backgroundColor: zone.color }}
              />
              <span className="text-sm text-text-primary">{zone.name}</span>
            </div>
            <span className="text-xs text-text-muted">Not assessed</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Zone detail panel ─────────────────────────────────────────────────────

interface ZonePanelProps {
  zone: Zone
  onClose: () => void
}

function ZonePanel({ zone, onClose: _onClose }: ZonePanelProps) {
  const navigate = useNavigate()
  const score = readZoneScore(zone.id)

  return (
    <div className="flex flex-col overflow-y-auto">
      {/* Color accent bar */}
      <div className="h-1 w-full flex-shrink-0" style={{ backgroundColor: zone.color }} />

      <div className="flex flex-1 flex-col overflow-y-auto p-6">
        {/* Zone header */}
        <h2 className="mt-4 text-2xl font-bold text-text-primary">{zone.name}</h2>
        <p className="mb-4 text-sm text-text-secondary">{zone.subtitle}</p>

        {/* Description */}
        <p className="mb-6 rounded-lg bg-surface-elevated p-4 text-sm leading-relaxed text-text-secondary">
          {zone.description}
        </p>

        {/* Capabilities */}
        <p className="mb-3 text-xs uppercase tracking-widest text-accent-primary">
          Capabilities in this zone
        </p>
        <ul className="mb-6">
          {zone.capabilities.map((cap) => (
            <li
              key={cap}
              className="flex items-center gap-3 border-b border-surface-border py-2 last:border-0"
            >
              <span
                className="h-2 w-2 flex-shrink-0 rounded-full"
                style={{ backgroundColor: zone.color }}
              />
              <span className="text-sm text-text-primary">{cap}</span>
            </li>
          ))}
        </ul>

        {/* Maturity score */}
        {score !== null ? (
          <div className="mb-6 rounded-lg border border-surface-border bg-surface-elevated p-4">
            <p className="text-xs uppercase tracking-wider text-text-muted">Maturity Score</p>
            <p className="mt-1 font-mono text-4xl font-bold text-accent-primary">{score}</p>
          </div>
        ) : (
          <p className="mb-6 text-sm text-text-muted">
            <span className="font-semibold uppercase tracking-wider">Maturity:</span> Not yet assessed
          </p>
        )}

        {/* CTAs */}
        <button
          type="button"
          onClick={() => navigate('/diagnostic')}
          className="w-full rounded-lg bg-accent-primary py-3 font-semibold text-text-inverse transition hover:bg-accent-secondary"
        >
          Begin Zone Assessment →
        </button>
        <button
          type="button"
          onClick={() => navigate('/cockpit')}
          className="mt-3 w-full rounded-lg border border-surface-border py-3 text-text-secondary transition hover:border-accent-primary hover:text-text-primary"
        >
          View Cockpit Dashboard
        </button>
      </div>
    </div>
  )
}

// ─── Page ──────────────────────────────────────────────────────────────────

export default function MapPage() {
  const [hoveredZone, setHoveredZone] = useState<string | null>(null)
  const [selectedZone, setSelectedZone] = useState<string | null>(null)

  const activeZone = ZONES.find((z) => z.id === selectedZone) ?? null

  function polygonFill(id: string): string {
    if (selectedZone === id) return 'rgba(255,255,255,0.12)'
    if (hoveredZone === id) return 'rgba(255,255,255,0.08)'
    return 'transparent'
  }

  function polygonFilter(id: string): string {
    if (hoveredZone === id || selectedZone === id) return 'url(#zone-glow)'
    return 'none'
  }

  return (
    <div className="flex h-[calc(100vh-56px)] flex-col overflow-hidden lg:flex-row">

      {/* ── Map column ── */}
      <div className="relative flex h-[50vh] flex-shrink-0 flex-col overflow-hidden lg:h-auto lg:flex-1">
        <div className="relative h-full min-h-96 w-full">

          {/* Layer 1 — background image with dark placeholder */}
          <div className="absolute inset-0 bg-surface-card">
            <img
              src="/map-bg.png"
              alt="Marketing World Map"
              className="h-full w-full object-contain object-center"
              onError={(e) => { e.currentTarget.style.display = 'none' }}
            />
          </div>

          {/* Layer 2 — SVG zone overlay */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 1456 816"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Marketing zone map"
          >
            <defs>
              <filter id="zone-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {ZONES.map((zone) => (
              <polygon
                key={zone.id}
                points={zone.points}
                fill={polygonFill(zone.id)}
                filter={polygonFilter(zone.id)}
                cursor="pointer"
                style={{ transition: 'fill 150ms ease' }}
                onMouseEnter={() => setHoveredZone(zone.id)}
                onMouseLeave={() => setHoveredZone(null)}
                onClick={() =>
                  setSelectedZone(zone.id === selectedZone ? null : zone.id)
                }
              />
            ))}
          </svg>
        </div>
      </div>

      {/* ── Right detail panel ── */}
      <div className="flex w-full flex-col overflow-hidden border-t border-surface-border bg-surface-card lg:w-96 lg:flex-shrink-0 lg:border-l lg:border-t-0">
        <div className="overflow-y-auto">
          {activeZone ? (
            <ZonePanel zone={activeZone} onClose={() => setSelectedZone(null)} />
          ) : (
            <WelcomePanel />
          )}
        </div>
      </div>

    </div>
  )
}
