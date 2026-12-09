import { useEffect, useState } from "react";
import { ABOUT } from "@/data/portfolio";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ProjectsScreen } from "@/components/ProjectsScreen";

export function Slide2() {
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsProjectsOpen(true);
    window.addEventListener("open-projects-screen", handleOpen);
    return () => window.removeEventListener("open-projects-screen", handleOpen);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#fcfbf8] text-neutral-900">
      {/* Decorative soft pink background blobs on the right */}
      <div className="pointer-events-none absolute -top-24 right-64 lg:right-80 xl:right-[420px] w-72 h-72 rounded-full bg-pink-200/35 blur-[2px] hidden md:block z-0" />
      <div className="pointer-events-none absolute -bottom-16 -right-12 w-64 h-64 rounded-full bg-pink-200/30 hidden md:block z-0" />

      <div className="md:hidden flex flex-col items-center pt-14 px-6 pb-16 relative z-10">
        {/* Right-side portrait composition for mobile */}
        <div className="relative mb-10 flex items-center justify-center">
          {/* Small animated decorative circles */}
          <span className="absolute -top-2 -left-4 w-4 h-4 rounded-full bg-pink-400/70 animate-pulse z-20" />
          <span className="absolute top-12 -right-3 w-3 h-3 rounded-full bg-pink-300/80 animate-bounce z-20" style={{ animationDuration: "3s" }} />
          <span className="absolute bottom-4 -left-2 w-2.5 h-2.5 rounded-full bg-pink-500/60 animate-ping z-20" style={{ animationDuration: "2.8s" }} />
          <span className="absolute -bottom-2 right-6 w-5 h-5 rounded-full bg-pink-300/70 animate-pulse z-20" style={{ animationDelay: "0.7s" }} />

          {/* Soft pink circular backdrop */}
          <div className="relative w-[270px] h-[270px] rounded-full bg-gradient-to-b from-[#ffe4f0] to-[#ffd2e6] border-4 border-white/80 shadow-xl shadow-pink-900/10 flex items-end justify-center overflow-visible">
            <img
              src="/Me.png"
              alt="Swastika Singh"
              className="w-[260px] h-[310px] object-contain object-bottom select-none pointer-events-none -mb-1 drop-shadow-md"
              draggable={false}
            />
          </div>
        </div>

        <ScrollReveal animation="3d-rise" className="w-full">
          <div className="w-full">
            <h2 className="script text-8xl md:text-8xl leading-none text-neutral-900 mb-4">
              about me
            </h2>
            <p className="text-[20px] leading-relaxed text-neutral-700">{ABOUT.intro}</p>

            <ul className="mt-6 space-y-2.5">
              {ABOUT.education.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-sm font-medium text-neutral-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-500 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>

      <div className="hidden md:block">
        {/* Right-side portrait composition — anchored to bottom edge of the slide */}
        <div className="absolute right-6 lg:right-14 xl:right-24 bottom-0 z-20 flex items-end justify-center pointer-events-none select-none">
          <div className="relative flex items-end justify-center">
            {/* Small animated decorative circles */}
            <span className="absolute top-6 -left-6 w-5 h-5 rounded-full bg-pink-400/70 animate-pulse z-20" />
            <span className="absolute top-24 -right-4 w-3.5 h-3.5 rounded-full bg-pink-300/80 animate-bounce z-20" style={{ animationDuration: "3.2s" }} />
            <span className="absolute bottom-24 -left-4 w-3 h-3 rounded-full bg-pink-500/60 animate-ping z-20" style={{ animationDuration: "2.8s" }} />
            <span className="absolute bottom-10 right-6 w-6 h-6 rounded-full bg-pink-300/70 animate-pulse z-20" style={{ animationDelay: "0.7s" }} />
            <span className="absolute top-1/2 -right-6 w-2.5 h-2.5 rounded-full bg-pink-400/65 animate-bounce z-20" style={{ animationDuration: "2.6s", animationDelay: "0.4s" }} />

            {/* Soft pink circular backdrop — raised up while keeping portrait anchored at bottom */}
            <div className="relative w-[420px] h-[420px] lg:w-[500px] lg:h-[500px] xl:w-[560px] xl:h-[560px] rounded-full bg-gradient-to-b from-[#ffe4f0] to-[#ffd2e6] border-4 border-white/85 shadow-2xl shadow-pink-900/10 flex items-end justify-center overflow-visible mb-16 lg:mb-20 xl:mb-24">
              <img
                src="/Me.png"
                alt="Swastika Singh"
                className="w-[440px] h-[520px] lg:w-[520px] lg:h-[610px] xl:w-[580px] xl:h-[680px] object-contain object-bottom -mb-16 lg:-mb-20 xl:-mb-24 drop-shadow-md"
                draggable={false}
              />
            </div>
          </div>
        </div>

        <main className="relative z-10 flex min-h-screen items-center pl-16 md:pl-24 lg:pl-36 pr-8 lg:pr-16">
          <div className="w-full max-w-md lg:max-w-lg xl:max-w-xl py-20">
            <ScrollReveal animation="3d-rise">
              <section id="about">
                <h2 className="script text-6xl md:text-7xl lg:text-8xl leading-none text-neutral-900 mb-6 drop-shadow-xs">
                  about me
                </h2>

                <p className="text-[18px] lg:text-[20px] leading-relaxed text-neutral-700 font-normal">
                  {ABOUT.intro}
                </p>

                <ul className="mt-7 space-y-3">
                  {ABOUT.education.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-base lg:text-[17px] font-medium text-neutral-800">
                      <span className="w-2 h-2 rounded-full bg-pink-500 flex-shrink-0 shadow-xs shadow-pink-500/50" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </ScrollReveal>
          </div>
        </main>
      </div>

      <ProjectsScreen isOpen={isProjectsOpen} onClose={() => setIsProjectsOpen(false)} />
    </section>
  );
}
