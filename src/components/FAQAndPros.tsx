import { useState } from "react";
import { ChevronDown, Monitor, Layers, MessageCircle, Eye, EyeOff } from "lucide-react";

const videoFaqs = [
  {
    q: "Why is this worth the cost when I can do it with AI?",
    a: "AI still struggles to depict consequences, injuries, or the physical reality of a hazard in a believable way — which is exactly what safety inductions need. Scene consistency is also unreliable; hallucinations across frames undermine the professional credibility of the content. Generating quality output at scale still burns significant credits, making it less cost-effective than it appears. And unlike a structured production, AI gives you limited iterative control — you're prompting and hoping rather than directing a process with defined review stages and guaranteed outcomes.",
  },
  {
    q: "What happens if our procedures change?",
    a: "Because the content is structured modularly, procedure changes typically only affect specific scenes. We can re-render or re-narrate the relevant section rather than restarting from scratch. You receive the master project files at delivery, so targeted updates are straightforward rather than a full reproduction.",
  },
  {
    q: "What devices does it run on?",
    a: "The master MP4 runs on any device — desktop, tablet, smartphone, touchscreen kiosk, or smartboard. No specialist software is required. You can play it directly, embed it in your own systems, or distribute it however suits your operation.",
  },
  {
    q: "Can it run offline?",
    a: "Yes. The MP4 file can be loaded onto USB drives, shared devices, or a local network — making it fully functional in underground, remote, or low-bandwidth environments where internet access is unreliable or unavailable.",
  },
  {
    q: "What information do you need from us?",
    a: "We need your site SOPs or safety rules, any existing induction materials, and your PPE standards. Access to one site contact who can review the script for accuracy is also required. If a film shoot is included, we'll need scheduled site access. Everything else — scripting, voiceover, animation, and editing — is handled by us.",
  },
];

const lmsFaqs = [
  {
    q: "What does the LMS actually add on top of the video?",
    a: "The LMS turns passive viewing into a documented, trackable event. Instead of assuming someone watched it, you get a timestamped record of who completed it, how long they spent, what assessment score they achieved, and whether they passed. That record is accessible instantly and holds up to audit.",
  },
  {
    q: "Can contractors complete induction before arriving on site?",
    a: "Yes — and this is one of the strongest arguments for adding LMS. Contractors access the induction via a link before their start date. By the time they arrive, completion is already confirmed and logged. You eliminate induction queues, reduce training centre congestion, and get workers productive from day one.",
  },
  {
    q: "Does it satisfy legal and compliance requirements?",
    a: "The LMS delivers a full audit trail — who was inducted, when, for how long, and with what result. This satisfies documentation requirements under MHSA, ISO, and contractor management frameworks, and provides a defensible record if an incident is investigated.",
  },
  {
    q: "What if someone just clicks through without paying attention?",
    a: "The interactive version includes locked progression — users cannot skip ahead without completing each section. Scenario-based questions require genuine decision-making. Time-gating and minimum pass rates ensure a standard of engagement before completion is recorded.",
  },
  {
    q: "Do workers need an account or app to access it?",
    a: "No app is required. Workers access the induction via a standard web browser on any device. Depending on your setup, access can be via a shared link, a QR code, or individual login credentials — whichever fits your contractor management process.",
  },
];

function AccordionGroup({
  faqs,
  openIndex,
  offset,
  onToggle,
}: {
  faqs: { q: string; a: string }[];
  openIndex: number | null;
  offset: number;
  onToggle: (i: number) => void;
}) {
  return (
    <div className="space-y-2">
      {faqs.map((faq, i) => {
        const idx = offset + i;
        const isOpen = openIndex === idx;
        return (
          <div
            key={i}
            className={`border rounded-xl overflow-hidden transition-colors duration-200 ${
              isOpen
                ? "border-red-800/50 bg-red-950/10"
                : "border-gray-800 bg-gray-900 hover:border-gray-700"
            }`}
          >
            <button
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
              onClick={() => onToggle(idx)}
            >
              <span className="text-white text-sm font-semibold leading-snug">{faq.q}</span>
              <ChevronDown
                size={16}
                className={`text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-red-400" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5">
                <p className="text-gray-400 text-sm leading-relaxed border-t border-gray-800 pt-4">
                  {faq.a}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function FAQAndPros() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [questionsRevealed, setQuestionsRevealed] = useState(false);
  const [flippedQuestions, setFlippedQuestions] = useState<Set<string>>(new Set());

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="bg-gray-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-red-500" />
            <span className="text-red-400 text-sm font-semibold tracking-widest uppercase">
              Due Diligence
            </span>
            <div className="h-px w-12 bg-red-500" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Questions & Considerations
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Everything you need to make a confident, informed decision before signing off.
          </p>
        </div>

        {/* Two-column FAQ layout */}
        <div className="grid lg:grid-cols-2 gap-10">

          {/* Video FAQ */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-gray-800 border border-gray-700">
                <Monitor size={13} className="text-gray-300" />
              </div>
              <span className="text-white text-sm font-bold tracking-wide">Video Induction</span>
            </div>
            <AccordionGroup
              faqs={videoFaqs}
              openIndex={openIndex}
              offset={0}
              onToggle={toggle}
            />
          </div>

          {/* LMS FAQ */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-red-950/60 border border-red-800/50">
                <Layers size={13} className="text-red-400" />
              </div>
              <span className="text-white text-sm font-bold tracking-wide">
                Combined with LMS
              </span>
              <span className="text-xs text-red-400 font-semibold uppercase tracking-widest border border-red-800/50 bg-red-950/40 px-2 py-0.5 rounded-full">
                Optional
              </span>
            </div>
            <AccordionGroup
              faqs={lmsFaqs}
              openIndex={openIndex}
              offset={videoFaqs.length}
              onToggle={toggle}
            />
          </div>

        </div>

        {/* Prospect questions */}
        <div className="mt-20">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-px flex-1 bg-gray-800" />
            <button
              onClick={() => setQuestionsRevealed(!questionsRevealed)}
              className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-gray-700 bg-gray-900 hover:border-red-800/60 hover:bg-red-950/20 transition-colors duration-200 group"
            >
              <MessageCircle size={13} className="text-red-400" />
              <span className="text-red-400 text-xs font-semibold tracking-widest uppercase">
                Questions for You
              </span>
              {questionsRevealed ? (
                <EyeOff size={13} className="text-gray-500 group-hover:text-red-400 transition-colors duration-200" />
              ) : (
                <Eye size={13} className="text-gray-500 group-hover:text-red-400 transition-colors duration-200" />
              )}
            </button>
            <div className="h-px flex-1 bg-gray-800" />
          </div>

          <div
            className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-500 ${
              questionsRevealed
                ? "opacity-100 translate-y-0 pointer-events-auto"
                : "opacity-0 -translate-y-3 pointer-events-none h-0 overflow-hidden"
            }`}
          >
            {[
              {
                number: "01",
                q: "Does the solution make sense to you?",
              },
              {
                number: "02",
                q: "On a scale from 1–10, how certain are you that this is the right solution for your business?",
              },
              {
                number: "03",
                q: "What would you need to see from us to feel fully confident moving forward?",
              },
              {
                number: "04",
                q: "Do you know anyone else who would benefit from a solution like this?",
              },
            ].map(({ number, q }) => {
              const isFlipped = flippedQuestions.has(number);
              return (
                <div
                  key={number}
                  className="flip-card cursor-pointer"
                  style={{ height: "160px" }}
                  onClick={() => {
                    setFlippedQuestions(prev => {
                      const next = new Set(prev);
                      next.has(number) ? next.delete(number) : next.add(number);
                      return next;
                    });
                  }}
                >
                  <div className={`flip-card-inner ${isFlipped ? "flipped" : ""}`}>
                    {/* Front */}
                    <div className="flip-card-front bg-gray-900 border border-gray-800 flex items-center justify-center hover:border-gray-700 transition-colors duration-200">
                      <span className="text-red-500 text-5xl font-black">{number}</span>
                    </div>
                    {/* Back */}
                    <div className="flip-card-back bg-gray-900 border border-red-800/50 flex items-center justify-center p-6">
                      <p className="text-white text-sm font-medium leading-relaxed text-center">{q}</p>
                    </div>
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
