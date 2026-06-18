export type Category =
  | 'structural'
  | 'safety'
  | 'electrical'
  | 'plumbing'
  | 'finishing'

export type Severity = 'critical' | 'major' | 'minor'

export type Status = 'open' | 'in-progress' | 'resolved'

export type Trade =
  | 'Electrician'
  | 'Plumber'
  | 'Mason'
  | 'Painter'
  | 'Scaffolder'
  | 'General Contractor'
  | 'Unassigned'

export interface TimelineEvent {
  status: Status
  at: string // ISO date
  by: string
}

export interface Comment {
  id: string
  author: string
  role: Trade
  text: string
  at: string
}

export interface Inspection {
  id: string
  projectId: string
  photo: string
  title: string
  category: Category
  severity: Severity
  severityScore: number // 0-100
  status: Status
  assignee: Trade
  description: string
  suggestedFix: string
  note?: string
  createdAt: string
  dueDate?: string
  location: string
  timeline: TimelineEvent[]
  comments: Comment[]
}

export interface Project {
  id: string
  name: string
  address: string
  status: 'Active' | 'On Hold' | 'Closing'
  lastInspection: string
  cover: string
}

export interface TeamMember {
  id: string
  name: string
  trade: Trade
  company: string
  phone: string
  activeIssues: number
}

export const projects: Project[] = [
  {
    id: 'kreuzberg-lofts',
    name: 'Kreuzberg Lofts',
    address: 'Wiener Straße 14, 10999 Berlin',
    status: 'Active',
    lastInspection: '2026-06-16',
    cover: '/construction-site-residential-loft-building-berlin.png',
  },
  {
    id: 'mitte-office',
    name: 'Mitte Office Tower',
    address: 'Chausseestraße 88, 10115 Berlin',
    status: 'Active',
    lastInspection: '2026-06-15',
    cover: '/construction-office-tower-steel-frame.png',
  },
  {
    id: 'prenzlauer-clinic',
    name: 'Prenzlauer Health Clinic',
    address: 'Schönhauser Allee 120, 10437 Berlin',
    status: 'Active',
    lastInspection: '2026-06-04',
    cover: '/construction-clinic-medical-building.png',
  },
  {
    id: 'spandau-logistics',
    name: 'Spandau Logistics Hub',
    address: 'Brunsbütteler Damm 450, 13581 Berlin',
    status: 'On Hold',
    lastInspection: '2026-06-02',
    cover: '/construction-warehouse-logistics-hub.png',
  },
]

const photos = [
  '/construction-issue-cracked-concrete-wall.png',
  '/construction-exposed-electrical-wiring.png',
  '/construction-water-leak-pipe.png',
  '/construction-missing-guardrail-safety.png',
  '/construction-unfinished-drywall-paint.png',
  '/construction-rebar-foundation.png',
]

function iso(daysAgo: number, hour = 9): string {
  const d = new Date('2026-06-17T00:00:00Z')
  d.setUTCDate(d.getUTCDate() - daysAgo)
  d.setUTCHours(hour, 0, 0, 0)
  return d.toISOString()
}

function buildTimeline(status: Status, created: string): TimelineEvent[] {
  const events: TimelineEvent[] = [
    { status: 'open', at: created, by: 'AI Inspection' },
  ]
  const base = new Date(created)
  if (status === 'in-progress' || status === 'resolved') {
    const t = new Date(base)
    t.setUTCDate(t.getUTCDate() + 1)
    events.push({ status: 'in-progress', at: t.toISOString(), by: 'M. Vogel' })
  }
  if (status === 'resolved') {
    const t = new Date(base)
    t.setUTCDate(t.getUTCDate() + 3)
    events.push({ status: 'resolved', at: t.toISOString(), by: 'M. Vogel' })
  }
  return events
}

interface Seed {
  title: string
  category: Category
  severity: Severity
  severityScore: number
  status: Status
  assignee: Trade
  description: string
  suggestedFix: string
  location: string
  photo: number
  daysAgo: number
}

const seedsByProject: Record<string, Seed[]> = {
  'kreuzberg-lofts': [
    {
      title: 'Diagonal crack in load-bearing wall',
      category: 'structural',
      severity: 'critical',
      severityScore: 92,
      status: 'open',
      assignee: 'Mason',
      description:
        'A diagonal crack approx. 1.2m long detected in the load-bearing wall on level 3, widening toward the window opening. Pattern suggests settlement stress.',
      suggestedFix:
        'Halt work in adjacent area. Commission structural engineer assessment before any further loading. Likely needs injection grouting or steel bracing.',
      location: 'Level 3 — Unit 3B',
      photo: 0,
      daysAgo: 1,
    },
    {
      title: 'Exposed junction box near stairwell',
      category: 'electrical',
      severity: 'major',
      severityScore: 68,
      status: 'in-progress',
      assignee: 'Electrician',
      description:
        'Open junction box with live conductors exposed at stairwell landing. No cover plate installed, accessible to all trades passing through.',
      suggestedFix:
        'De-energize circuit, terminate conductors properly, and install rated cover plate. Verify against DIN VDE 0100.',
      location: 'Level 2 — Stairwell B',
      photo: 1,
      daysAgo: 2,
    },
    {
      title: 'Missing edge guardrail on balcony',
      category: 'safety',
      severity: 'critical',
      severityScore: 88,
      status: 'open',
      assignee: 'Scaffolder',
      description:
        'Balcony slab on level 4 has no edge protection. Fall height exceeds 4m. Immediate fall hazard for workers.',
      suggestedFix:
        'Install compliant guardrail system (top rail, mid rail, toe board) before resuming work on this elevation.',
      location: 'Level 4 — Balcony 4A',
      photo: 3,
      daysAgo: 1,
    },
    {
      title: 'Water staining on ceiling below bathroom',
      category: 'plumbing',
      severity: 'major',
      severityScore: 61,
      status: 'in-progress',
      assignee: 'Plumber',
      description:
        'Active water staining spreading on ceiling directly below the level 2 bathroom rough-in. Suggests a failed connection upstream.',
      suggestedFix:
        'Pressure-test the supply lines above, locate the leaking joint, and re-seal. Replace affected drywall after drying.',
      location: 'Level 1 — Hallway',
      photo: 2,
      daysAgo: 4,
    },
    {
      title: 'Drywall seams not finished in unit 2A',
      category: 'finishing',
      severity: 'minor',
      severityScore: 24,
      status: 'open',
      assignee: 'Painter',
      description:
        'Several drywall seams in unit 2A remain untaped and unsanded. Will block painting schedule.',
      suggestedFix:
        'Tape, mud, and sand all open seams. Prime before paint coat.',
      location: 'Level 2 — Unit 2A',
      photo: 4,
      daysAgo: 3,
    },
    {
      title: 'Rebar spacing irregular in slab pour zone',
      category: 'structural',
      severity: 'major',
      severityScore: 70,
      status: 'resolved',
      assignee: 'Mason',
      description:
        'Rebar grid spacing in the level 3 slab pour zone exceeds spec in two areas, risking insufficient reinforcement.',
      suggestedFix:
        'Re-tie rebar to spec spacing and re-inspect before concrete pour is scheduled.',
      location: 'Level 3 — Slab Zone C',
      photo: 5,
      daysAgo: 8,
    },
    {
      title: 'Temporary lighting circuit overloaded',
      category: 'electrical',
      severity: 'minor',
      severityScore: 33,
      status: 'resolved',
      assignee: 'Electrician',
      description:
        'Temporary lighting on level 1 tripping intermittently, indicating circuit overload.',
      suggestedFix:
        'Redistribute load across additional circuit or add a dedicated breaker for the temp lighting.',
      location: 'Level 1 — General',
      photo: 1,
      daysAgo: 10,
    },
    {
      title: 'Loose scaffold board on north face',
      category: 'safety',
      severity: 'major',
      severityScore: 64,
      status: 'open',
      assignee: 'Scaffolder',
      description:
        'A scaffold board on the north elevation is not secured and shifts under load.',
      suggestedFix:
        'Secure or replace the board and re-check all platform fixings on the run.',
      location: 'Exterior — North Face',
      photo: 3,
      daysAgo: 2,
    },
  ],
  'mitte-office': [
    {
      title: 'Spalling concrete at column base',
      category: 'structural',
      severity: 'critical',
      severityScore: 90,
      status: 'open',
      assignee: 'Mason',
      description:
        'Concrete spalling with exposed rebar at the base of column C-12. Corrosion visible on exposed steel.',
      suggestedFix:
        'Engineer review required. Remove loose material, treat rebar for corrosion, and patch with structural repair mortar.',
      location: 'Level 5 — Column C-12',
      photo: 0,
      daysAgo: 2,
    },
    {
      title: 'Distribution panel left unlocked',
      category: 'electrical',
      severity: 'major',
      severityScore: 59,
      status: 'in-progress',
      assignee: 'Electrician',
      description:
        'Main distribution panel on level 6 is open and unlocked with breakers accessible.',
      suggestedFix:
        'Install and lock panel cover. Restrict access to qualified personnel only.',
      location: 'Level 6 — Riser Room',
      photo: 1,
      daysAgo: 3,
    },
    {
      title: 'Standing water near elevator pit',
      category: 'plumbing',
      severity: 'major',
      severityScore: 66,
      status: 'open',
      assignee: 'Plumber',
      description:
        'Standing water accumulating in the elevator pit, source unclear — possibly groundwater ingress or a leaking line.',
      suggestedFix:
        'Pump out water, identify source, and install sump pump if ingress is confirmed.',
      location: 'Basement — Elevator Pit',
      photo: 2,
      daysAgo: 5,
    },
    {
      title: 'Floor opening without cover',
      category: 'safety',
      severity: 'critical',
      severityScore: 85,
      status: 'in-progress',
      assignee: 'General Contractor',
      description:
        'Service penetration opening on level 7 left uncovered and unmarked. Fall hazard.',
      suggestedFix:
        'Install secured cover rated for foot traffic and mark clearly. Barricade until covered.',
      location: 'Level 7 — Core',
      photo: 3,
      daysAgo: 1,
    },
    {
      title: 'Curtain wall sealant gaps',
      category: 'finishing',
      severity: 'minor',
      severityScore: 28,
      status: 'open',
      assignee: 'General Contractor',
      description:
        'Gaps in curtain wall perimeter sealant on the east facade, level 4. Water infiltration risk.',
      suggestedFix:
        'Re-apply continuous weatherproof sealant bead and inspect for full coverage.',
      location: 'Level 4 — East Facade',
      photo: 4,
      daysAgo: 6,
    },
    {
      title: 'Conduit run blocking fire damper',
      category: 'electrical',
      severity: 'major',
      severityScore: 55,
      status: 'resolved',
      assignee: 'Electrician',
      description:
        'Newly run conduit obstructs operation of a fire damper in the level 3 duct.',
      suggestedFix: 'Reroute conduit to maintain damper clearance per code.',
      location: 'Level 3 — Mechanical',
      photo: 1,
      daysAgo: 9,
    },
    {
      title: 'Uneven screed on level 2 floor',
      category: 'finishing',
      severity: 'minor',
      severityScore: 22,
      status: 'resolved',
      assignee: 'Mason',
      description:
        'Floor screed on level 2 shows deviation beyond tolerance, affecting flooring install.',
      suggestedFix: 'Grind high spots and apply self-leveling compound.',
      location: 'Level 2 — Open Office',
      photo: 5,
      daysAgo: 12,
    },
    {
      title: 'Welded connection lacks inspection tag',
      category: 'structural',
      severity: 'major',
      severityScore: 62,
      status: 'open',
      assignee: 'General Contractor',
      description:
        'Steel beam connection on level 8 missing weld inspection tag/sign-off.',
      suggestedFix:
        'Schedule certified weld inspection and document before enclosure.',
      location: 'Level 8 — Frame',
      photo: 0,
      daysAgo: 4,
    },
    {
      title: 'Trip hazard from trailing cables',
      category: 'safety',
      severity: 'minor',
      severityScore: 30,
      status: 'in-progress',
      assignee: 'Electrician',
      description:
        'Power tool cables running across the main level 5 walkway without protection.',
      suggestedFix: 'Route cables overhead or use cable ramps on walkways.',
      location: 'Level 5 — Walkway',
      photo: 1,
      daysAgo: 2,
    },
  ],
  'prenzlauer-clinic': [
    {
      title: 'Sagging floor joist in east wing',
      category: 'structural',
      severity: 'critical',
      severityScore: 87,
      status: 'open',
      assignee: 'Mason',
      description:
        'Visible deflection in a floor joist in the east wing, exceeding acceptable sag.',
      suggestedFix:
        'Structural engineer to assess; likely sistering or temporary shoring required.',
      location: 'Ground — East Wing',
      photo: 0,
      daysAgo: 13,
    },
    {
      title: 'Medical gas line unlabeled',
      category: 'plumbing',
      severity: 'major',
      severityScore: 67,
      status: 'in-progress',
      assignee: 'Plumber',
      description:
        'Medical gas piping rough-in not labeled per healthcare facility standard.',
      suggestedFix:
        'Apply standardized color-coded labeling and verify against medical gas spec.',
      location: 'Level 1 — Ward A',
      photo: 2,
      daysAgo: 14,
    },
    {
      title: 'Emergency exit partially obstructed',
      category: 'safety',
      severity: 'critical',
      severityScore: 83,
      status: 'open',
      assignee: 'General Contractor',
      description:
        'Stored materials partially block the designated emergency exit route on level 1.',
      suggestedFix:
        'Clear the egress path immediately and maintain unobstructed exit width.',
      location: 'Level 1 — Exit 2',
      photo: 3,
      daysAgo: 9,
    },
    {
      title: 'Grounding not bonded at panel',
      category: 'electrical',
      severity: 'major',
      severityScore: 64,
      status: 'in-progress',
      assignee: 'Electrician',
      description:
        'Equipment grounding conductor not bonded to the panel enclosure in room 112.',
      suggestedFix: 'Bond grounding conductor and test continuity.',
      location: 'Level 1 — Room 112',
      photo: 1,
      daysAgo: 11,
    },
    {
      title: 'Tile layout misaligned in corridor',
      category: 'finishing',
      severity: 'minor',
      severityScore: 19,
      status: 'open',
      assignee: 'Painter',
      description:
        'Floor tile layout in main corridor drifts out of alignment toward the nurse station.',
      suggestedFix: 'Re-set affected tiles to maintain consistent grout lines.',
      location: 'Level 1 — Corridor',
      photo: 4,
      daysAgo: 15,
    },
    {
      title: 'Backflow preventer missing',
      category: 'plumbing',
      severity: 'major',
      severityScore: 58,
      status: 'resolved',
      assignee: 'Plumber',
      description:
        'Backflow preventer not installed on the level 2 utility sink supply.',
      suggestedFix: 'Install code-compliant backflow preventer and test.',
      location: 'Level 2 — Utility',
      photo: 2,
      daysAgo: 20,
    },
    {
      title: 'Insufficient cover on slab rebar',
      category: 'structural',
      severity: 'minor',
      severityScore: 36,
      status: 'resolved',
      assignee: 'Mason',
      description:
        'Concrete cover over rebar below minimum in a localized area of the level 2 slab.',
      suggestedFix: 'Add chairs to raise rebar and re-inspect before pour.',
      location: 'Level 2 — Slab',
      photo: 5,
      daysAgo: 22,
    },
    {
      title: 'Paint overspray on window frames',
      category: 'finishing',
      severity: 'minor',
      severityScore: 15,
      status: 'open',
      assignee: 'Painter',
      description: 'Overspray visible on aluminum window frames in ward B.',
      suggestedFix: 'Mask and clean frames; touch up surrounding paint.',
      location: 'Level 1 — Ward B',
      photo: 4,
      daysAgo: 10,
    },
  ],
  'spandau-logistics': [
    {
      title: 'Anchor bolts under-torqued on steel column',
      category: 'structural',
      severity: 'critical',
      severityScore: 89,
      status: 'open',
      assignee: 'General Contractor',
      description:
        'Anchor bolts at the base of a primary steel column appear under-torqued, with washers loose.',
      suggestedFix:
        'Torque all anchor bolts to spec and document. Engineer to verify connection.',
      location: 'Bay 4 — Column Line D',
      photo: 0,
      daysAgo: 16,
    },
    {
      title: 'Roof drain not connected',
      category: 'plumbing',
      severity: 'major',
      severityScore: 60,
      status: 'open',
      assignee: 'Plumber',
      description:
        'Roof drain leader terminates without connection to the storm line.',
      suggestedFix:
        'Connect leader to storm drainage and test for flow before roofing completion.',
      location: 'Roof — Bay 2',
      photo: 2,
      daysAgo: 17,
    },
    {
      title: 'No fall protection on mezzanine edge',
      category: 'safety',
      severity: 'critical',
      severityScore: 84,
      status: 'in-progress',
      assignee: 'Scaffolder',
      description:
        'Mezzanine edge lacks guardrails where workers are actively installing racking.',
      suggestedFix:
        'Install temporary guardrail or require harness with anchor points until permanent rail is set.',
      location: 'Mezzanine — Section 1',
      photo: 3,
      daysAgo: 15,
    },
    {
      title: 'Main feeder cable insulation nicked',
      category: 'electrical',
      severity: 'major',
      severityScore: 63,
      status: 'open',
      assignee: 'Electrician',
      description:
        'Insulation on the main feeder cable shows a nick near the service entrance.',
      suggestedFix:
        'Inspect conductor; repair or replace the damaged section before energizing.',
      location: 'Service — Main Run',
      photo: 1,
      daysAgo: 16,
    },
    {
      title: 'Slab joint sealant incomplete',
      category: 'finishing',
      severity: 'minor',
      severityScore: 21,
      status: 'open',
      assignee: 'Mason',
      description:
        'Control joint sealant in the warehouse slab is incomplete in bay 3.',
      suggestedFix: 'Complete joint sealant fill across all control joints.',
      location: 'Bay 3 — Slab',
      photo: 5,
      daysAgo: 18,
    },
    {
      title: 'Loading dock leveler hydraulics leaking',
      category: 'plumbing',
      severity: 'minor',
      severityScore: 34,
      status: 'resolved',
      assignee: 'General Contractor',
      description: 'Hydraulic fluid weeping from a dock leveler unit.',
      suggestedFix: 'Replace seals and top up hydraulic fluid; test cycle.',
      location: 'Dock 3',
      photo: 2,
      daysAgo: 25,
    },
  ],
}

export const inspections: Inspection[] = Object.entries(seedsByProject).flatMap(
  ([projectId, seeds]) =>
    seeds.map((s, i) => {
      const createdAt = iso(s.daysAgo, 8 + (i % 8))
      const due = new Date(createdAt)
      due.setUTCDate(due.getUTCDate() + (s.severity === 'critical' ? 2 : 7))
      return {
        id: `${projectId}-${i + 1}`,
        projectId,
        photo: photos[s.photo],
        title: s.title,
        category: s.category,
        severity: s.severity,
        severityScore: s.severityScore,
        status: s.status,
        assignee: s.assignee,
        description: s.description,
        suggestedFix: s.suggestedFix,
        createdAt,
        dueDate: s.status === 'resolved' ? undefined : due.toISOString(),
        location: s.location,
        timeline: buildTimeline(s.status, createdAt),
        comments:
          i % 3 === 0
            ? [
                {
                  id: `${projectId}-${i + 1}-c1`,
                  author: 'M. Vogel',
                  role: 'General Contractor',
                  text: 'Flagged this on the morning walk. Please prioritize.',
                  at: iso(s.daysAgo - 1 < 0 ? 0 : s.daysAgo - 1, 10),
                },
                {
                  id: `${projectId}-${i + 1}-c2`,
                  author: s.assignee,
                  role: s.assignee,
                  text: 'Got it — scheduling a crew to look at this.',
                  at: iso(s.daysAgo - 1 < 0 ? 0 : s.daysAgo - 1, 13),
                },
              ]
            : [],
      } satisfies Inspection
    }),
)

export const team: TeamMember[] = [
  {
    id: 't1',
    name: 'Lukas Brandt',
    trade: 'Electrician',
    company: 'Brandt Elektrotechnik',
    phone: '+49 30 1234 5601',
    activeIssues: inspections.filter(
      (i) => i.assignee === 'Electrician' && i.status !== 'resolved',
    ).length,
  },
  {
    id: 't2',
    name: 'Sofia Neumann',
    trade: 'Plumber',
    company: 'Neumann Sanitär GmbH',
    phone: '+49 30 1234 5602',
    activeIssues: inspections.filter(
      (i) => i.assignee === 'Plumber' && i.status !== 'resolved',
    ).length,
  },
  {
    id: 't3',
    name: 'Jakob Richter',
    trade: 'Mason',
    company: 'Richter Bau',
    phone: '+49 30 1234 5603',
    activeIssues: inspections.filter(
      (i) => i.assignee === 'Mason' && i.status !== 'resolved',
    ).length,
  },
  {
    id: 't4',
    name: 'Emil Kruse',
    trade: 'Painter',
    company: 'Kruse Maler & Lackierer',
    phone: '+49 30 1234 5604',
    activeIssues: inspections.filter(
      (i) => i.assignee === 'Painter' && i.status !== 'resolved',
    ).length,
  },
  {
    id: 't5',
    name: 'Hannah Fischer',
    trade: 'Scaffolder',
    company: 'Fischer Gerüstbau',
    phone: '+49 30 1234 5605',
    activeIssues: inspections.filter(
      (i) => i.assignee === 'Scaffolder' && i.status !== 'resolved',
    ).length,
  },
  {
    id: 't6',
    name: 'Markus Vogel',
    trade: 'General Contractor',
    company: 'Vogel Generalunternehmer',
    phone: '+49 30 1234 5600',
    activeIssues: inspections.filter(
      (i) => i.assignee === 'General Contractor' && i.status !== 'resolved',
    ).length,
  },
]

export const trades: Trade[] = [
  'Electrician',
  'Plumber',
  'Mason',
  'Painter',
  'Scaffolder',
  'General Contractor',
  'Unassigned',
]
