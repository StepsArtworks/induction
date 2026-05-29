import { useState } from "react";
import { Film, CheckCircle, ChevronDown, ShieldCheck, Scale, TrendingDown, Gavel, BarChart2, Truck, Users, Globe, Zap } from "lucide-react";
import { timeline, assumptions } from "../data/frcp";

const deliverableActivities = [
  "One day of on-site filming at your operations (optional add-on)",
  "Filming of site environments, access points, and safety-relevant workstations",
  "Creation of 3D site environments matched to your specific workplace",
  "Visualisation of hazards, exclusion zones, and critical control points",
  "Animated walkthroughs of site access, emergency routes, and procedures",
  "Integration of animation with filmed footage where applicable",
  "Animated worst-case scenarios demonstrating real accident consequences and risk outcomes",
  "Content written by educational specialists applying proven learning design methodologies and instructional principles",
];

const outcomes = [
  { icon: Globe, label: "Reputation & Corporate Image", body: "A professional, high-quality induction signals to every worker and contractor that safety is taken seriously at every level of the organisation." },
  { icon: Scale, label: "Compliance & Legal Protection", body: "Documented, consistent training that satisfies MHSA, OSHA, and ISO requirements — with a defensible record of exactly who was trained and when." },
  { icon: TrendingDown, label: "Risk Reduction", body: "Hazards are made visible before workers encounter them. Correct procedures are demonstrated, not described — reducing the gap between knowledge and behaviour." },
  { icon: Gavel, label: "Plausible Defensibility in the Event of an Incident", body: "If an incident occurs, you can demonstrate that the relevant risks were clearly communicated, procedures were shown, and the worker's induction was properly recorded." },
  { icon: BarChart2, label: "Standardisation of Training", body: "Every inductee — employee, contractor, or visitor — sees exactly the same content to the same standard, regardless of who is facilitating or which shift they arrive on." },
  { icon: Zap, label: "Operational Efficiency", body: "Eliminate induction queues and training centre bottlenecks. Workers can complete induction remotely, freeing your safety team for higher-value tasks." },
  { icon: Truck, label: "Contractor Control", body: "Contractors complete induction before they arrive on site. You have proof of completion before anyone enters the gate — reducing liability and administrative burden." },
  { icon: Globe, label: "Cultural Messaging", body: "Embed your organisation's values, leadership expectations, and safety culture into every induction — not just the rules, but the why behind them." },
  { icon: Users, label: "Workforce Engagement", body: "Immersive 3D environments and real site footage hold attention in a way a slideshow cannot, leading to better knowledge retention and a workforce that actually absorbs the content." },
];

export default function ScopeAndTimeline() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section id="scope" className="bg-gray-900 pt-10 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-12 bg-red-500" />
              <span className="text-red-400 text-sm font-semibold tracking-widest uppercase">
                Scope of Work
              </span>
              <div className="h-px w-12 bg-red-500" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              What You Receive
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              One core deliverable — an animated induction video with optional on-site filming to maximise authenticity and relatability.
            </p>
          </div>

          {/* Single merged deliverable card */}
          <div className="bg-gray-950 border border-gray-800 rounded-2xl overflow-hidden">
            <div className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-red-600/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Film size={22} className="text-red-400" />
                </div>
                <div>
                  <div className="text-red-400 text-xs font-bold tracking-widest uppercase mb-1">Deliverable</div>
                  <h3 className="text-white font-bold text-xl">1 × Induction Training Video</h3>
                  <p className="text-gray-500 text-sm mt-1">3D animation · Optional on-site film shoot · MP4 1080p · ~10 minutes</p>
                </div>
              </div>

              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 mb-8">
                {deliverableActivities.map((a, i) => {
                  const highlight = i >= deliverableActivities.length - 2;
                  return (
                    <li key={a} className={`flex items-start gap-3 text-sm ${highlight ? "text-pulse-white" : "text-gray-400"}`}>
                      <CheckCircle size={14} className={`mt-0.5 flex-shrink-0 ${highlight ? "text-green-400" : "text-green-500"}`} />
                      {a}
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-gray-800 pt-5">
                <div className="text-gray-500 text-xs uppercase tracking-widest mb-1">Output</div>
                <div className="text-gray-300 text-sm font-medium">Master MP4 (1080p) · Animated induction video · Ready for LMS, kiosk, or standalone deployment</div>
              </div>
            </div>

            {/* What you're actually buying — accordion */}
            <div className="border-t border-gray-800">
              <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between px-8 py-5 text-left hover:bg-gray-900/50 transition-colors"
              >
                <span className="text-white font-semibold text-sm">What you're actually buying</span>
                <ChevronDown
                  size={16}
                  className={`text-gray-400 transition-transform duration-300 ${open ? "rotate-180 text-red-400" : ""}`}
                />
              </button>

              {open && (
                <div className="px-8 pb-8">
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                    Beyond the video file, this production delivers measurable organisational outcomes across safety, compliance, and operations.
                  </p>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
                    {outcomes.map((o, i) => {
                      const Icon = o.icon;
                      return (
                        <div key={i} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                          <div>
                            <div className="text-white text-sm font-semibold mb-0.5">{o.label}</div>
                            <div className="text-gray-500 text-xs leading-relaxed">{o.body}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="timeline" className="bg-gray-950 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-12 bg-red-500" />
                <span className="text-red-400 text-sm font-semibold tracking-widest uppercase">
                  Development Process
                </span>
              </div>
              <h2 className="text-4xl font-black text-white mb-4">
                6-Week Timeline
              </h2>
              <p className="text-gray-400 leading-relaxed mb-10">
                A structured 6-week production schedule ensures quality at every
                stage, with clear milestones and client review points built in.
              </p>

              <div className="relative">
                <div className="absolute left-5 top-0 bottom-0 w-px bg-gray-800" />
                <div className="space-y-2">
                  {timeline.map((t, i) => (
                    <div key={i} className="relative flex gap-6 items-start pl-12">
                      <div className={`absolute left-3.5 w-3 h-3 rounded-full border-2 border-gray-950 mt-4 ${t.color}`} />
                      <div
                        className={`flex-1 rounded-xl px-5 py-4 border ${
                          i === 0
                            ? "bg-red-950/20 border-red-900/40"
                            : i === 5
                            ? "bg-green-950/20 border-green-900/40"
                            : "bg-gray-900 border-gray-800"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-white font-semibold text-sm">{t.phase}</div>
                            <div className="text-gray-400 text-xs mt-1">{t.milestone}</div>
                          </div>
                          <div className="bg-gray-950 border border-gray-700 rounded px-2 py-1 flex-shrink-0">
                            <span className="text-gray-400 text-xs font-mono">{t.week}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-12 bg-red-500" />
                <span className="text-red-400 text-sm font-semibold tracking-widest uppercase">
                  Assumptions & Exclusions
                </span>
              </div>
              <h2 className="text-4xl font-black text-white mb-4">
                Key Assumptions
              </h2>
              <p className="text-gray-400 leading-relaxed mb-8">
                The following conditions form the basis of this proposal. Any
                significant changes may require revised scoping.
              </p>
              <div className="space-y-3">
                {assumptions.map((a, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 bg-gray-900 border border-gray-800 rounded-xl px-5 py-4"
                  >
                    <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-gray-400 text-xs font-mono">{i + 1}</span>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">{a}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <div className="text-gray-400 text-xs uppercase tracking-widest font-semibold mb-4">
                  Feedback Cycles
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Rounds per Deliverable", value: "1" },
                    { label: "Total Feedback Cycles", value: "2" },
                    { label: "Languages", value: "English" },
                    { label: "Video Format", value: "MP4 1080p" },
                  ].map((m) => (
                    <div key={m.label} className="bg-gray-950 rounded-lg p-3">
                      <div className="text-white font-bold text-lg">{m.value}</div>
                      <div className="text-gray-500 text-xs">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
