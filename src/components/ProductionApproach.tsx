import { useState, useRef, useCallback } from "react";
import { Play, Pause, ChevronDown, ChevronUp, Mic } from "lucide-react";
import { asset } from "../utils/asset";

const filmImages = [
  asset("Real-World_Filming_1.jpg"),
  asset("Real-World_Filming_2.jpg"),
  asset("Real-World_Filming_3.jpg"),
  asset("Real-World_Filming_4.jpg"),
  asset("Real-World_Filming_5.jpg"),
];

const animImages = [
  asset("3D_environments_1.jpg"),
  asset("3D_environments_2.jpg"),
  asset("3D_environments_3.jpg"),
  asset("3D_environments_4.jpg"),
  asset("3D_environments_5.jpg"),
  asset("3D_environments_6.jpg"),
];

function ImageGrid({ images }: { images: string[] }) {
  const isFive = images.length === 5;
  return (
    <div className="space-y-2">
      {isFive ? (
        <>
          <div className="grid grid-cols-2 gap-2">
            {images.slice(0, 2).map((src, i) => (
              <div key={i} className="aspect-video rounded-lg overflow-hidden relative group cursor-pointer">
                <img src={src} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {images.slice(2).map((src, i) => (
              <div key={i} className="aspect-video rounded-lg overflow-hidden relative group cursor-pointer">
                <img src={src} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {images.map((src, i) => (
            <div key={i} className="aspect-square rounded-lg overflow-hidden relative group cursor-pointer">
              <img src={src} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

const narrativeSteps: { step: string; label: string; blocks: Block[] }[] = [
  {
    step: "01",
    label: "Welcome & Booking Process",
    blocks: [
      { type: "p", text: "Hello and a very warm welcome." },
      { type: "p", text: "We thank you for taking a few moments to go through this induction. At our company, your health and safety is of utmost importance to us, and this video will provide you with all necessary guidelines, rules, and procedures while on our premises." },
      { type: "p", text: "Our vision is to be recognised for excellence in South Africa and within our industry. Our mission is to take care of the health and safety of our employees, contractors, and visitors, while also protecting the environment." },
      { type: "p", text: "You will be identified as a visitor by your host, who will provide the necessary information to arrange your access. You may receive a confirmation message regarding your visit. On the day of your visit, you will meet your host. Please remember to bring your identification document. Once identified, you will begin the induction process. After completing the induction, you will be formally granted access and provided with a visitor access card if required." },
    ],
  },
  {
    step: "02",
    label: "Security and Access",
    blocks: [
      { type: "p", text: "Right of admission to the premises is reserved. You will not be allowed access until you have been positively identified." },
      { type: "p", text: "Please note that the premises are under 24-hour CCTV surveillance. By entering the premises, you acknowledge that CCTV footage may be recorded for security and safety purposes." },
      { type: "ul", items: [
        "Security personnel reserve the right to search any person, vehicle, parcel, or container entering or leaving the premises.",
        "Cameras are not allowed on site unless written permission has been obtained.",
        "Where your cell phone is fitted with a camera, this will be allowed under the strict rule that no unauthorized photos are taken.",
        "Firearms and weapons are prohibited. If you are carrying any of these items, you must declare possession and make use of the secure storage facilities provided until your departure.",
        "The company reserves the right to request a drug or alcohol assessment on any person behaving in a manner that suggests intoxication. Refusal or a positive result may result in denied access to the premises.",
        "Violent or abusive behaviour and contravention of these rules will not be tolerated.",
        "Do not enter restricted areas unless authorised to do so.",
        "Any person found to contravene these rules may face immediate removal from the premises.",
      ]},
    ],
  },
  {
    step: "03",
    label: "General Guidelines & Slips, Trips & Falls",
    blocks: [
      { type: "p", text: "Visitors are not allowed to perform any physical work while on the premises unless specifically authorised. Take care of yourself and those around you while on site. Obey any lawful instruction given in the interest of health and safety. Report any unsafe acts or conditions to your host immediately. You must remain escorted by your host at all times while on the premises." },
      { type: "ul", items: [
        "Pedestrians must always cross at designated pedestrian crossings.",
        "Smoking is only permitted in designated smoking areas.",
      ]},
      { type: "p", text: "Be aware of your surroundings. Some areas may become slippery when wet, which could result in slips, falls, and injuries. Beware of tripping hazards such as cables or uneven surfaces. When using stairs, always hold the handrail. Do not run, as this may cause you to lose balance and fall. Do not use your cell phone while walking, as this reduces awareness of your surroundings and may lead to incidents or injuries." },
    ],
  },
  {
    step: "04",
    label: "Emergency Situations",
    blocks: [
      { type: "p", text: "Throughout the site you will see green signs indicating emergency assembly points. Please familiarise yourself with the nearest assembly point in case of an emergency. Also take note of the emergency escape routes located throughout the building." },
      { type: "p", text: "In the event of a fire or evacuation, an alarm will sound with accompanying warning lights. Your host will accompany you to the nearest assembly point. Emergency coordinators will direct activities at the assembly area." },
      { type: "ul", items: [
        "Walk, do not run.",
        "Do not use elevators during an emergency. Use the stairs.",
        "Once the building has been evacuated, a roll call may be conducted at the assembly point.",
        "You may only return to the building once the emergency has been declared over and the area is confirmed safe.",
      ]},
      { type: "p", text: "Firefighting equipment such as fire extinguishers and fire hoses are located throughout the site. In case of fire, activate the nearest fire alarm point if safe to do so." },
      { type: "p", text: "Should an emergency arise and you are unable to contact your host, dial: [INSERT EMERGENCY NUMBER]" },
    ],
  },
  {
    step: "05",
    label: "Environmental Management & Health",
    blocks: [
      { type: "p", text: "We strive to build trust and cooperation with employees, contractors, suppliers, and the community through a proactive approach to environmental management. We aim to continuously improve our environmental performance by reducing resource consumption, preventing pollution, and promoting environmental awareness and participation." },
      { type: "ul", items: [
        "Do not damage fauna or flora.",
        "Do not litter.",
        "Use electricity responsibly and switch off lights, air conditioners, and equipment when not in use.",
        "Use water responsibly and do not leave taps running.",
        "Do not pollute drains. Only rainwater may enter stormwater systems.",
        "Dispose of waste in the correct bins.",
        "The company follows a Zero Waste to Landfill objective focused on reducing, reusing, and recycling waste.",
        "Colour-coded bins may be used for waste segregation: General waste, Plastic waste, Cans and recyclable metals.",
      ]},
      { type: "p", text: "Due to the possible presence of Hazardous Biological Agents such as Covid-19 and Influenza, additional health regulations may apply when entering or working on site. These may include maintaining social distancing, wearing appropriate protective equipment where required, and temperature screening or health questionnaires upon entry. If you begin to feel unwell during your visit, immediately inform your host, who will assist you in following the appropriate procedures." },
      { type: "p", text: "Thank you for taking the time to complete this visitor induction and for helping us maintain a healthy, safe, and environmentally responsible workplace." },
    ],
  },
];

function VoiceoverCard({
  name,
  role,
  image,
  src,
  activeId,
  id,
  onPlay,
}: {
  name: string;
  role: string;
  image: string;
  src: string | null;
  activeId: string | null;
  id: string;
  onPlay: (id: string, audio: HTMLAudioElement) => void;
}) {
  const isPlaying = activeId === id;
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);

  function toggle() {
    if (!src) return;
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      onPlay("", audio);
    } else {
      onPlay(id, audio);
      audio.play().catch(() => {});
    }
  }

  function handleTimeUpdate() {
    if (dragging.current) return;
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    setProgress((audio.currentTime / audio.duration) * 100);
  }

  function handleEnded() {
    onPlay("", audioRef.current!);
    setProgress(0);
  }

  const seekTo = useCallback((clientX: number) => {
    const track = trackRef.current;
    const audio = audioRef.current;
    if (!track || !audio || !audio.duration) return;
    const rect = track.getBoundingClientRect();
    const pct = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    audio.currentTime = pct * audio.duration;
    setProgress(pct * 100);
  }, []);

  function handleTrackMouseDown(e: React.MouseEvent) {
    if (!src) return;
    dragging.current = true;
    seekTo(e.clientX);

    function onMove(ev: MouseEvent) { seekTo(ev.clientX); }
    function onUp() {
      dragging.current = false;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    }
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }

  function handleTrackTouchStart(e: React.TouchEvent) {
    if (!src) return;
    dragging.current = true;
    seekTo(e.touches[0].clientX);

    function onMove(ev: TouchEvent) { seekTo(ev.touches[0].clientX); }
    function onEnd() {
      dragging.current = false;
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onEnd);
    }
    window.addEventListener("touchmove", onMove);
    window.addEventListener("touchend", onEnd);
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden flex gap-0">
      <div className="relative w-28 flex-shrink-0 flex items-end justify-center overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full object-contain object-bottom"
          style={{ minHeight: "140px", maxHeight: "160px" }}
          loading="lazy"
        />
      </div>
      <div className="flex-1 p-4 flex flex-col justify-between">
        <div>
          <div className="text-white font-bold text-base leading-tight">{name}</div>
          <div className="text-gray-500 text-xs mt-0.5">{role}</div>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <button
            onClick={toggle}
            disabled={!src}
            className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all
              ${src
                ? "bg-red-600 hover:bg-red-500 hover:scale-105 shadow-lg shadow-red-900/40 cursor-pointer"
                : "bg-gray-800 cursor-not-allowed opacity-50"
              }`}
          >
            {isPlaying ? (
              <Pause size={16} fill="white" className="text-white" />
            ) : (
              <Play size={16} fill="white" className="text-white ml-0.5" />
            )}
          </button>
          <div className="flex-1">
            <div
              ref={trackRef}
              onMouseDown={handleTrackMouseDown}
              onTouchStart={handleTrackTouchStart}
              className={`relative h-4 flex items-center group ${src ? "cursor-pointer" : ""}`}
            >
              <div className="absolute inset-y-0 flex items-center w-full">
                <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-500 rounded-full"
                    style={{ width: `${progress}%`, transition: dragging.current ? "none" : "width 0.2s" }}
                  />
                </div>
              </div>
              {src && (
                <div
                  className="absolute w-3 h-3 bg-white rounded-full shadow-md shadow-black/50 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ left: `${progress}%` }}
                />
              )}
            </div>
            {!src && (
              <div className="text-gray-600 text-xs mt-1">Sample coming soon</div>
            )}
          </div>
        </div>
      </div>
      {src && (
        <audio
          ref={audioRef}
          src={src}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
        />
      )}
    </div>
  );
}

function VoiceoverPlayer() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);

  function handlePlay(id: string, audio: HTMLAudioElement) {
    if (activeAudioRef.current && activeAudioRef.current !== audio) {
      activeAudioRef.current.pause();
    }
    activeAudioRef.current = id ? audio : null;
    setActiveId(id || null);
  }

  return (
    <div className="space-y-4">
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-1">
          <Mic size={15} className="text-red-500" />
          <span className="text-white font-bold text-base">Sample Voiceovers</span>
        </div>
        <p className="text-gray-500 text-xs leading-relaxed pl-5">
          These samples read the full script to give you a feel for tone, pacing, and delivery style before final narrator selection.
        </p>
      </div>
      <VoiceoverCard
        id="sekou"
        name="Sekou"
        role="Male Narrator"
        image={asset("Sekou.png")}
        src="https://tbrhub.com/induction/Induction%20Audio_Sekou.mp3"
        activeId={activeId}
        onPlay={handlePlay}
      />
      <VoiceoverCard
        id="thandi"
        name="Thandi"
        role="Female Narrator"
        image={asset("Thandi.png")}
        src="https://tbrhub.com/induction/Induction%20Audio_Thandi.mp3"
        activeId={activeId}
        onPlay={handlePlay}
      />
    </div>
  );
}

function NarrativeAccordion() {
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <div className="space-y-2">
      {narrativeSteps.map((s, i) => (
        <div key={s.step} className="border border-gray-800 rounded-xl overflow-hidden">
          <button
            onClick={() => setExpanded(expanded === i ? null : i)}
            className="w-full flex items-center gap-4 px-4 py-3 bg-gray-900 hover:bg-gray-800/80 transition-colors text-left"
          >
            <span className="text-red-500 font-mono text-sm font-bold flex-shrink-0">{s.step}</span>
            <span className="text-gray-300 text-sm flex-1">{s.label}</span>
            {expanded === i ? (
              <ChevronUp size={15} className="text-gray-500 flex-shrink-0" />
            ) : (
              <ChevronDown size={15} className="text-gray-500 flex-shrink-0" />
            )}
          </button>
          {expanded === i && (
            <div className="px-4 py-4 bg-gray-900/50 border-t border-gray-800 space-y-3">
              {s.blocks.map((block, j) =>
                block.type === "p" ? (
                  <p key={j} className="text-gray-400 text-sm leading-relaxed">{block.text}</p>
                ) : (
                  <ul key={j} className="space-y-1.5 pl-1">
                    {block.items.map((item, k) => (
                      <li key={k} className="flex items-start gap-3 text-sm text-gray-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function ProductionApproach() {
  return (
    <section id="approach" className="bg-gray-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-red-500" />
            <span className="text-red-400 text-sm font-semibold tracking-widest uppercase">
              Creative Direction
            </span>
            <div className="h-px w-12 bg-red-500" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Production Approach
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A mixed-media strategy combining the authenticity of real-world
            filming with the clarity of 3D animation — built to immerse new
            arrivals in your site from the very first frame.
          </p>
        </div>

        <div className="space-y-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-red-500 text-2xl font-black">3.1</span>
                <h3 className="text-white text-2xl font-bold">
                  Real-World Filming
                </h3>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                Professional filming at your site gives inductees an immediate connection to the real environment
                they are entering. Seeing familiar faces, equipment, and spaces on screen builds trust and
                dramatically improves knowledge retention from the very first viewing.
              </p>
              <ul className="space-y-3">
                {[
                  "Site entrances, access roads, and signage",
                  "Workstations, plant areas, and restricted zones",
                  "Workers demonstrating correct safe behaviours",
                  "Emergency infrastructure — exits, muster points, first aid",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-300 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 inline-flex items-center gap-2 bg-gray-900 border border-gray-800 rounded-lg px-4 py-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-gray-300 text-sm">Professional Crew</span>
              </div>
            </div>
            <ImageGrid images={filmImages} />
          </div>

          <div className="h-px bg-gray-800" />

          <div id="narration" className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-red-500 text-2xl font-black">3.2</span>
                <h3 className="text-white text-2xl font-bold">
                  Narration & Structured Storytelling
                </h3>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                Professional narration guides each inductee through a deliberate
                learning journey — from site orientation to emergency procedures
                and personal responsibility. Every induction follows a proven
                5-step narrative framework designed for maximum comprehension and recall.
              </p>

              <div className="flex items-center gap-3 mb-3">
                <div className="h-px flex-1 bg-gray-800" />
                <span className="text-xs text-gray-500 font-semibold tracking-widest uppercase">Script Sample · Office Visitor Induction</span>
                <div className="h-px flex-1 bg-gray-800" />
              </div>

              <NarrativeAccordion />

              <div className="mt-6 bg-gradient-to-r from-red-950/30 to-transparent border border-red-900/30 rounded-xl p-5">
                <p className="text-gray-300 text-sm italic leading-relaxed">
                  "Thank you for taking the time to complete this visitor induction and for helping us maintain a
                  <span className="text-red-400 font-semibold"> healthy, safe, and environmentally responsible workplace.</span>"
                </p>
              </div>
            </div>

            <VoiceoverPlayer />
          </div>

          <div className="h-px bg-gray-800" />

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-red-500 text-2xl font-black">3.3</span>
                <h3 className="text-white text-2xl font-bold">3D Animation</h3>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                Every 3D induction begins with extensive asset creation — custom-modelled site environments
                that replicate your actual workplace, populated with fully rigged characters built from the
                ground up. Detailed texturing, lighting, and scene construction happen before a single frame
                is rendered, ensuring every scene is instantly recognisable to your workforce.
              </p>
              <ul className="space-y-3">
                {[
                  "Custom environment modelling — your site layout, buildings & infrastructure",
                  "Character creation: modelling, rigging & skinning for fluid animation",
                  "Material & texture work for photorealistic surfaces and equipment",
                  "Scene lighting matched to your real indoor and outdoor environments",
                  "Full animation pipeline: movement, timing, and camera choreography",
                  "High-resolution rendering with VFX compositing in post-production",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-300 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <ImageGrid images={animImages} />
            </div>
          </div>

          <div className="h-px bg-gray-800" />

          {/* Production Process Video */}
          <div className="w-full">
            <div className="text-center mb-4">
              <span className="text-red-400 text-xs font-semibold tracking-widest uppercase">Behind the Lens</span>
              <h4 className="text-white font-bold text-xl mt-1">Full Production Process Walkthrough</h4>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              {/* Desktop: horizontal row */}
              <div className="hidden md:flex items-stretch">
                <a
                  href="https://youtu.be/MfS7dfBgo2U"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex-shrink-0 w-56 overflow-hidden"
                >
                  <img
                    src="https://img.youtube.com/vi/MfS7dfBgo2U/maxresdefault.jpg"
                    alt="Production Process Walkthrough"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/35 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center border border-white/30 backdrop-blur-sm bg-white/20 group-hover:bg-red-600 transition-all">
                      <Play size={13} fill="white" className="text-white ml-0.5" />
                    </div>
                  </div>
                </a>
                <div className="flex flex-1 items-stretch divide-x divide-gray-800">
                  {[
                    { num: "01", label: "Pre-Production", items: ["Ideation", "Story", "Script", "Storyboard"] },
                    { num: "02", label: "3D Production", items: ["Modelling", "Animation", "Lighting", "Rendering"] },
                    { num: "03", label: "Post-Production", items: ["Audio", "VFX", "Colour Correction"] },
                  ].map((stage) => (
                    <div key={stage.num} className="flex-1 flex flex-col justify-center px-6 py-4">
                      <div className="text-red-500 font-black text-xs mb-1">{stage.num}</div>
                      <div className="text-white font-semibold text-sm mb-2">{stage.label}</div>
                      <div className="flex flex-col gap-1">
                        {stage.items.map((item) => (
                          <span key={item} className="flex items-center gap-1.5 text-gray-500 text-xs">
                            <span className="w-1 h-1 rounded-full bg-gray-600 flex-shrink-0" />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile: stacked */}
              <div className="md:hidden">
                <a
                  href="https://youtu.be/MfS7dfBgo2U"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block w-full aspect-video overflow-hidden"
                >
                  <img
                    src="https://img.youtube.com/vi/MfS7dfBgo2U/maxresdefault.jpg"
                    alt="Production Process Walkthrough"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/35 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center border border-white/30 backdrop-blur-sm bg-white/20 group-hover:bg-red-600 transition-all">
                      <Play size={15} fill="white" className="text-white ml-0.5" />
                    </div>
                  </div>
                </a>
                <div className="grid grid-cols-3 divide-x divide-gray-800 border-t border-gray-800">
                  {[
                    { num: "01", label: "Pre-Production", items: ["Ideation", "Story", "Script", "Storyboard"] },
                    { num: "02", label: "3D Production", items: ["Modelling", "Animation", "Lighting", "Rendering"] },
                    { num: "03", label: "Post-Production", items: ["Audio", "VFX", "Colour Correction"] },
                  ].map((stage) => (
                    <div key={stage.num} className="px-3 py-3">
                      <div className="text-red-500 font-black text-xs mb-0.5">{stage.num}</div>
                      <div className="text-white font-semibold text-xs mb-1.5">{stage.label}</div>
                      <div className="flex flex-col gap-1">
                        {stage.items.map((item) => (
                          <span key={item} className="text-gray-500 text-xs leading-tight">{item}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
