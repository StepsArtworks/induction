import { Truck, ArrowUp, MoveUp, Lock, Flame, Shield, AlertTriangle, Zap, Droplets, CircleDashed, Mountain, Brain as Train, Link, Bomb, TrafficCone, Container, Layers, ArrowDownUp, BedDouble, Thermometer, Factory, Wrench, HardHat, Wind, Ear, FileText, Users, Leaf, Compass, ShieldCheck, Sun, Trash2, Globe, Radio, CloudRain, ChevronDown, Plus, HeartPulse, ClipboardList, Siren, Bolt, TreePine, BadgeCheck, UserCheck, BookOpen, Building2, FlaskConical, Pickaxe } from "lucide-react";
import { frcpTopics } from "../data/frcp";
import { asset } from "../utils/asset";

const industries = [
  { label: "Petrochemical", icon: Factory },
  { label: "Energy & Utilities", icon: Zap },
  { label: "Construction", icon: HardHat },
  { label: "Manufacturing", icon: Wrench },
  { label: "Oil & Gas", icon: Droplets },
  { label: "Food & Beverage", icon: Leaf },
  { label: "Logistics & Transport", icon: Truck },
  { label: "Smelting & Metals", icon: Thermometer },
];

type TopicGroup = {
  category: string;
  color: string;
  topics: { label: string; icon: React.ElementType }[];
};

const sopGroups: TopicGroup[] = [
  {
    category: "Employee Induction",
    color: "blue",
    topics: [
      { label: "Site Rules & Conduct", icon: BadgeCheck },
      { label: "Hazard Identification", icon: AlertTriangle },
      { label: "PPE Requirements", icon: ShieldCheck },
      { label: "Emergency Procedures", icon: Siren },
      { label: "Reporting & Escalation", icon: Radio },
    ],
  },
  {
    category: "Contractor Induction",
    color: "amber",
    topics: [
      { label: "Permit to Work", icon: ClipboardList },
      { label: "Site Access & Boundaries", icon: Lock },
      { label: "Contractor Responsibilities", icon: UserCheck },
      { label: "Isolation Requirements", icon: Bolt },
      { label: "Toolbox Talk Requirements", icon: FileText },
    ],
  },
  {
    category: "Visitor Induction",
    color: "orange",
    topics: [
      { label: "Escorted Access Rules", icon: Users },
      { label: "Prohibited Areas", icon: TrafficCone },
      { label: "Minimum PPE", icon: HardHat },
      { label: "Emergency Exits & Muster", icon: ArrowUp },
      { label: "Photography & Device Policy", icon: Shield },
    ],
  },
  {
    category: "General Induction",
    color: "red",
    topics: [
      { label: "Company Safety Policy", icon: BookOpen },
      { label: "Code of Business Conduct", icon: Globe },
      { label: "Environmental Awareness", icon: TreePine },
      { label: "Health & Wellness", icon: HeartPulse },
    ],
  },
  {
    category: "Refresher Induction",
    color: "green",
    topics: [
      { label: "Annual Re-induction", icon: BookOpen },
      { label: "Post-Incident Re-entry", icon: AlertTriangle },
      { label: "Procedure Updates", icon: FileText },
      { label: "Seasonal Site Changes", icon: Leaf },
      { label: "& Many More...", icon: Plus },
    ],
  },
  {
    category: "Training & Compliance",
    color: "slate",
    topics: [
      { label: "Auditable Training Record", icon: BadgeCheck },
      { label: "Language Accessibility", icon: Globe },
      { label: "Assessment Integration", icon: ClipboardList },
      { label: "LMS-Ready Formats", icon: BookOpen },
      { label: "Annual Refresher Versions", icon: Radio },
    ],
  },
];

const categoryColors: Record<string, { bg: string; border: string; text: string; dot: string }> = {
  blue:   { bg: "bg-blue-950/30",   border: "border-blue-800/30",   text: "text-blue-400",   dot: "bg-blue-500" },
  amber:  { bg: "bg-amber-950/30",  border: "border-amber-800/30",  text: "text-amber-400",  dot: "bg-amber-500" },
  orange: { bg: "bg-orange-950/30", border: "border-orange-800/30", text: "text-orange-400", dot: "bg-orange-500" },
  red:    { bg: "bg-red-950/30",    border: "border-red-800/30",    text: "text-red-400",    dot: "bg-red-500" },
  green:  { bg: "bg-green-950/30",  border: "border-green-800/30",  text: "text-green-400",  dot: "bg-green-500" },
  slate:  { bg: "bg-gray-800/30",   border: "border-gray-700/30",   text: "text-gray-400",   dot: "bg-gray-500" },
};

const iconMap: Record<string, React.ElementType> = {
  Truck,
  ArrowUp,
  MoveUp,
  Lock,
  Flame,
  Shield,
  AlertTriangle,
  Zap,
  Droplets,
  CircleDashed,
  Mountain,
  Train,
  Link,
  Bomb,
  TrafficCone,
  Container,
  Layers,
  ArrowDownUp,
  BedDouble,
  Thermometer,
  Factory,
  HardHat,
  Wrench,
  Wrench2: Wrench,
  Flask: FlaskConical,
  Building: Building2,
  Wind,
  Pickaxe,
};

export default function FRCPTopics() {
  return (
    <section id="topics" className="bg-gray-900 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-red-500" />
            <span className="text-red-400 text-sm font-semibold tracking-widest uppercase">
              Induction Environments
            </span>
            <div className="h-px w-12 bg-red-500" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Induction Videos of Interest
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Each environment gets its own dedicated 10-minute induction video —
            custom-built to the hazards, rules, and culture of that specific workplace.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {frcpTopics.map((topic, i) => {
            const Icon = iconMap[topic.icon] || Shield;
            return (
              <div
                key={topic.id}
                onClick={topic.featured ? () => {
                  const el = document.getElementById("narration");
                  if (!el) return;
                  const offset = 80;
                  const top = el.getBoundingClientRect().top + window.scrollY - offset;
                  window.scrollTo({ top, behavior: "smooth" });
                } : undefined}
                className={`group relative bg-gray-950 border rounded-xl overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-black/50 ${
                  topic.featured
                    ? "border-red-600/40 hover:border-red-500 cursor-pointer"
                    : "border-gray-800 hover:border-gray-700"
                }`}
              >
                {topic.featured && (
                  <div className="absolute top-3 right-3 z-10 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded">
                    Sample Script
                  </div>
                )}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={asset(topic.image)}
                    alt={topic.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <div className="w-7 h-7 bg-red-600/90 rounded flex items-center justify-center">
                      <Icon size={14} className="text-white" />
                    </div>
                    <span className="text-red-300 text-xs font-bold tracking-wide">
                      {topic.id}
                    </span>
                  </div>
                  <div className="absolute top-3 left-3 bg-gray-950/70 text-gray-300 text-xs font-mono px-2 py-0.5 rounded">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-white font-bold text-base mb-2 leading-snug">
                    {topic.title}
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed line-clamp-3">
                    {topic.description}
                  </p>
                  {topic.clients && topic.clients.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-gray-800">
                      <p className="text-gray-600 text-[10px] uppercase tracking-widest font-semibold mb-2">Produced for</p>
                      <div className="overflow-hidden relative">
                        <div className="flex gap-6 animate-ticker group-hover:[animation-play-state:paused] whitespace-nowrap">
                          {[...topic.clients, ...topic.clients].map((client, idx) => (
                            <span key={idx} className="text-xs text-gray-400 font-medium shrink-0">
                              {client}
                              <span className="ml-6 text-gray-700">·</span>
                            </span>
                          ))}
                        </div>
                        <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-gray-950 to-transparent pointer-events-none" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Beyond Mining — new layout */}
        <div className="mt-12">
          {/* Section header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-red-500" />
              <span className="text-red-400 text-xs font-semibold tracking-widest uppercase">Not Just One Industry</span>
              <div className="h-px w-8 bg-red-500" />
            </div>
            <h3 className="text-white text-3xl sm:text-4xl font-black leading-tight mb-3">
              Inductions Built for <span className="text-red-500">Any Industry</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xl mx-auto">
              Our production capability delivers premium induction content across any sector where getting new workers up to speed safely is non-negotiable.
            </p>
          </div>

          {/* Industries — grid cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-12">
            {industries.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="group flex items-center gap-3 bg-gray-950 border border-gray-800 hover:border-red-700/50 hover:bg-gray-900 px-4 h-14 transition-all duration-200"
              >
                <div className="shrink-0 w-8 h-8 bg-red-600/10 group-hover:bg-red-600/20 flex items-center justify-center transition-colors">
                  <Icon size={15} className="text-red-400" />
                </div>
                <span className="text-gray-300 text-xs font-semibold leading-snug">{label}</span>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-gray-800 mb-12" />

          {/* SOP Topics */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-red-500" />
              <span className="text-red-400 text-xs font-semibold tracking-widest uppercase">Induction Types</span>
              <div className="h-px w-8 bg-red-500" />
            </div>
            <h3 className="text-white text-3xl sm:text-4xl font-black leading-tight mb-3">
              Any Audience. <span className="text-red-500">Any Induction.</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xl mx-auto">
              From first-day employees to short-stay visitors — each induction is tailored to the audience, the site, and the level of risk they face.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-800/50 rounded-xl overflow-hidden border border-gray-800">
            {sopGroups.map((group) => {
              const c = categoryColors[group.color];
              return (
                <div key={group.category} className="bg-gray-900 p-6 hover:bg-gray-950 transition-colors group">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className={`w-2 h-6 rounded-full ${c.dot}`} />
                    <span className={`text-xs font-bold uppercase tracking-widest ${c.text}`}>{group.category}</span>
                  </div>
                  <div className="space-y-2.5">
                    {group.topics.map(({ label, icon: Icon }) => (
                      <div key={label} className="flex items-center gap-2.5">
                        <Icon size={12} className={`shrink-0 ${label === "& Many More..." ? "text-gray-600" : "text-gray-600 group-hover:text-gray-500 transition-colors"}`} />
                        <span className={`text-sm leading-tight ${label === "& Many More..." ? "text-gray-600 italic" : "text-gray-400"}`}>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
