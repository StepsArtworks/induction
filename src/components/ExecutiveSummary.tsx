import { Target, Users, Film, Award } from "lucide-react";
import BoilerRoomLogo from "./BoilerRoomLogo";

const goals = [
  {
    icon: Target,
    title: "Set the Standard from Day One",
    description:
      "Establish a consistent safety culture by immersing new workers in your site-specific hazards, rules, and expectations before they set foot on the floor.",
  },
  {
    icon: Film,
    title: "Communicate Procedures Visually",
    description:
      "Blend real operational footage with 3D animation to walk inductees through site layout, critical controls, and correct behaviours in a way that sticks.",
  },
  {
    icon: Users,
    title: "Tailored to Your Workforce",
    description:
      "Separate induction videos for employees, contractors, visitors, and general audiences — each pitched at the right level of detail for the audience.",
  },
  {
    icon: Award,
    title: "Compliance You Can Prove",
    description:
      "Deliver a documented, auditable induction process. Consistent content every time means no gaps, no shortcuts, and a defensible record of training.",
  },
];

export default function ExecutiveSummary() {
  return (
    <section id="summary" className="bg-gray-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-red-500" />
              <span className="text-red-400 text-sm font-semibold tracking-widest uppercase">
                Executive Summary
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-8">
              An Animated Induction
              <br />
              <span className="text-red-500">Training</span> Solution
            </h2>
            <div className="bg-gradient-to-r from-red-950/40 to-gray-900 border border-red-900/30 rounded-xl p-6 mb-4">
              <div className="text-red-400 text-xs font-semibold uppercase tracking-widest mb-2">
                Why a 10-Minute Induction Video?
              </div>
              <p className="text-gray-300 leading-relaxed text-sm">
                Ten minutes is the proven sweet spot for induction content —
                comprehensive enough to cover site rules, hazard awareness, and
                emergency procedures, yet short enough to hold full attention
                from the very first day. The same production can be adapted into
                role-specific versions for employees, contractors, and visitors
                without starting from scratch.
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-0">
              <div className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-4">
                Prepared By
              </div>
              <div className="flex flex-col gap-2">
                <BoilerRoomLogo size="md" showTagline={true} />
                <div className="text-gray-500 text-xs pl-13 mt-1">
                  Consulting — Est. 1999 | 154 Bram Fisher Drive, Randburg 2194 | 011 326 2619
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {goals.map((goal) => {
              const Icon = goal.icon;
              return (
                <div
                  key={goal.title}
                  className="bg-gray-900 border border-gray-800 hover:border-red-800/50 rounded-xl p-6 transition-all group"
                >
                  <div className="w-10 h-10 bg-red-600/10 group-hover:bg-red-600/20 rounded-lg flex items-center justify-center mb-4 transition-colors">
                    <Icon size={20} className="text-red-400" />
                  </div>
                  <h3 className="text-white font-bold mb-2">{goal.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {goal.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
