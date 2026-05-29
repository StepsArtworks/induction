import { Play, Clock, RefreshCw, Users, BookOpen, GraduationCap, CheckCircle, BarChart2, Trophy } from "lucide-react";
import VideoStyleSelector from "./VideoStyleSelector";

const formats = [
  {
    type: "Refresher",
    duration: "5 – 7 min",
    description:
      "A condensed version of the full site induction. Designed for returning workers, contractors needing a quick re-induction, or anyone who completed the full induction previously. Same critical controls — tightly packaged.",
    tag: "Refresher",
    tagColor: "bg-blue-900/60 text-blue-300 border border-blue-700/40",
    cardColor: "border-blue-800/30 bg-blue-950/10",
    ringColor: "",
    icon: RefreshCw,
    accentColor: "text-blue-400",
    badgeBar: "bg-blue-900/40",
    note: "Shortened version of the site-specific induction",
    audience: null,
    youtubeId: "-yPioA7lwvI",
    image: "https://img.youtube.com/vi/-yPioA7lwvI/maxresdefault.jpg",
  },
  {
    type: "Site-Specific Induction",
    duration: "~10 min",
    description:
      "The recommended format. Comprehensive and site-specific — covering hazards, rules, emergency procedures, and behavioural expectations. Can be tailored for visitors, employees, and contractors depending on the access level required.",
    tag: "Recommended",
    tagColor: "bg-red-600 text-white",
    cardColor: "border-red-700/50 bg-red-950/10",
    ringColor: "ring-2 ring-red-600/30",
    icon: Users,
    accentColor: "text-red-400",
    badgeBar: "bg-red-900/40",
    note: null,
    audience: ["Visitor", "Employee", "Contractor"],
    youtubeId: "Exee5pjnU8s",
    image: "https://img.youtube.com/vi/Exee5pjnU8s/maxresdefault.jpg",
    featured: true,
  },
  {
    type: "Generic Induction",
    duration: "30 min +",
    description:
      "A comprehensive, industry-wide induction not tied to a specific site. Covers broad safety principles, legislative compliance, hazard categories, and behavioural standards applicable across any environment in the sector.",
    tag: "Comprehensive",
    tagColor: "bg-gray-700/60 text-gray-300 border border-gray-600/40",
    cardColor: "border-gray-700/40 bg-gray-900/20",
    ringColor: "",
    icon: BookOpen,
    accentColor: "text-gray-400",
    badgeBar: "bg-gray-800/60",
    note: "Not site-specific — broad sector compliance coverage",
    audience: null,
    youtubeId: "v-0DwTWTsJs",
    image: "https://img.youtube.com/vi/v-0DwTWTsJs/maxresdefault.jpg",
  },
];

export default function VideoFormats() {
  return (
    <section className="bg-gray-900 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-red-500" />
            <span className="text-red-400 text-sm font-semibold tracking-widest uppercase">
              Flexible Formats
            </span>
            <div className="h-px w-12 bg-red-500" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            One Topic, Multiple Formats
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Every induction topic can be delivered at different depths — from a focused refresher
            for returning workers to a comprehensive generic module covering full sector compliance.
          </p>
        </div>

        {/* Relationship diagram */}
        <div className="hidden md:flex items-center justify-center gap-0 mb-8">
          <div className="flex flex-col items-center gap-1">
            <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">Refresher</span>
            <span className="text-gray-600 text-[10px]">5 – 7 min</span>
          </div>
          <div className="flex items-center mx-4 gap-1">
            <div className="h-px w-8 bg-gradient-to-r from-blue-700/40 to-red-700/40" />
            <span className="text-gray-600 text-[10px] italic px-1">derived from</span>
            <div className="h-px w-8 bg-gradient-to-r from-red-700/40 to-gray-700/40" />
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-red-400 text-xs font-semibold tracking-wider uppercase">Site-Specific</span>
            <span className="text-gray-600 text-[10px]">~10 min</span>
          </div>
          <div className="flex items-center mx-4 gap-1">
            <div className="h-px w-8 bg-gradient-to-r from-red-700/40 to-gray-700/40" />
            <span className="text-gray-600 text-[10px] italic px-1">extends to</span>
            <div className="h-px w-8 bg-gradient-to-r from-gray-700/40 to-gray-500/20" />
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-gray-400 text-xs font-semibold tracking-wider uppercase">Generic</span>
            <span className="text-gray-600 text-[10px]">30 min +</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {formats.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.type} className={`flex flex-col rounded-xl border overflow-hidden ${f.cardColor} ${f.ringColor}`}>
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={f.image}
                    alt={f.type}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/55" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <a
                      href={`https://www.youtube.com/watch?v=${f.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full flex items-center justify-center border border-white/30 backdrop-blur-sm bg-white/20 hover:bg-red-600 transition-all"
                    >
                      <Play size={16} fill="white" className="text-white ml-0.5" />
                    </a>
                    <div className="flex items-center gap-1.5 bg-black/50 rounded px-2.5 py-1 backdrop-blur-sm">
                      <Clock size={11} className="text-gray-300" />
                      <span className="text-white text-xs font-semibold">{f.duration}</span>
                    </div>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded ${f.tagColor}`}>
                      {f.tag}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <Icon size={15} className={f.accentColor} />
                    <h3 className="text-white font-bold text-base">{f.type}</h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed flex-1">{f.description}</p>

                  {/* Audience */}
                  {f.audience && (
                    <div className="mt-4 pt-3 border-t border-gray-800/60">
                      <p className="text-gray-600 text-[10px] uppercase tracking-widest font-semibold mb-3">Suitable for</p>
                      <div className="flex items-center justify-center gap-6">
                        {f.audience.map((a) => (
                          <div key={a} className="flex items-center gap-2">
                            <div className="w-1 h-4 rounded-full bg-red-600/70 flex-shrink-0" />
                            <span className="text-gray-300 text-sm font-medium">{a}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Note */}
                  {f.note && (
                    <div className="mt-4 pt-3 border-t border-gray-800/60">
                      <p className="text-gray-500 text-xs italic">{f.note}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* E-Learning Card */}
        <div className="mt-6 rounded-xl border border-emerald-700/40 bg-emerald-950/10 overflow-hidden">
          <div className="grid lg:grid-cols-5 gap-0">

            {/* Left: all text content */}
            <div className="lg:col-span-3 px-5 py-4 flex flex-col gap-3 border-b lg:border-b-0 lg:border-r border-emerald-800/30">

              {/* Header row */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-900/50 border border-emerald-700/40 flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={15} className="text-emerald-400" />
                </div>
                <h3 className="text-white font-black text-base leading-tight flex-1">Interactive E-Learning Package</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-700/30 text-emerald-300 border border-emerald-700/40 whitespace-nowrap">
                  Add-On Solution
                </span>
              </div>

              <p className="text-gray-400 text-xs leading-relaxed">
                Induction videos packaged inside a fully interactive e-learning module — formative &amp; summative assessments, optional gamification, facilitator-led or self-directed. Available in three tiers.
              </p>

              {/* Attributes + Tiers side by side */}
              <div className="flex gap-3">
                {[
                  { icon: CheckCircle, label: "Assessments" },
                  { icon: Trophy,      label: "Gamified Option" },
                  { icon: BarChart2,   label: "Self-Directed" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex-1 flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-gray-900/50 border border-gray-800/50">
                    <Icon size={12} className="text-emerald-400 flex-shrink-0" />
                    <span className="text-gray-300 text-[11px] font-medium leading-tight">{label}</span>
                  </div>
                ))}
              </div>

              {/* Tiers + note inline */}
              <div className="flex gap-2">
                {[
                  { label: "Tier 1", name: "Foundational" },
                  { label: "Tier 2", name: "Enhanced", highlight: true },
                  { label: "Tier 3", name: "Immersive" },
                ].map((t) => (
                  <div key={t.label} className={`flex-1 rounded px-2.5 py-1.5 border text-center ${t.highlight ? "border-emerald-600/50 bg-emerald-900/20" : "border-gray-800/50 bg-gray-900/40"}`}>
                    <div className={`text-[9px] font-bold uppercase tracking-widest ${t.highlight ? "text-emerald-400" : "text-gray-600"}`}>{t.label}</div>
                    <div className="text-white text-[11px] font-semibold">{t.name}</div>
                  </div>
                ))}
              </div>

            </div>

            {/* Right: video thumbnail */}
            <div className="lg:col-span-2 relative overflow-hidden min-h-[160px]">
              <img
                src="https://img.youtube.com/vi/dktRxYUnAo4/maxresdefault.jpg"
                alt="Interactive E-Learning Package"
                className="w-full h-full object-cover absolute inset-0"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/55" />
              <div className="absolute inset-0 flex items-center justify-center">
                <a
                  href="https://youtu.be/dktRxYUnAo4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full flex items-center justify-center border border-white/30 backdrop-blur-sm bg-white/20 hover:bg-red-600 transition-all"
                >
                  <Play size={14} fill="white" className="text-white ml-0.5" />
                </a>
              </div>
            </div>

          </div>
        </div>

        <VideoStyleSelector />
      </div>
    </section>
  );
}
