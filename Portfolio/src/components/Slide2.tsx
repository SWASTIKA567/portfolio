import { useRef, useEffect, useState } from "react";
import vinyl from "@/assets/pink-vinyl.png";
import { ABOUT } from "@/data/portfolio";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Tilt3D } from "@/components/Tilt3D";
import { ProjectsScreen } from "@/components/ProjectsScreen";
import { CharacterViewer3D } from "@/components/CharacterViewer3D";

export function Slide2() {
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [isHoveredDesktop, setIsHoveredDesktop] = useState(false);
  const [isHoveredMobile, setIsHoveredMobile] = useState(false);
  const bgVinylRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const handleOpen = () => setIsProjectsOpen(true);
    window.addEventListener("open-projects-screen", handleOpen);
    return () => window.removeEventListener("open-projects-screen", handleOpen);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!bgVinylRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      bgVinylRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#fcfbf8] text-neutral-900">
      <div className="pointer-events-none absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 hidden md:block z-0">
        <img
          ref={bgVinylRef}
          src={vinyl}
          alt=""
          aria-hidden="true"
          className="vinyl-spin h-[200vh] w-[200vh] max-w-none select-none pointer-events-none opacity-85 transition-transform duration-500 ease-out"
        />
      </div>

      <div className="md:hidden flex flex-col items-center pt-12 px-6 pb-12 relative z-10">
        <div className="mb-6 mt-2">
          <Tilt3D maxTilt={12} scale={1.02} glare={true}>
            <div
              onClick={() => setIsHoveredMobile((prev) => !prev)}
              onMouseEnter={() => setIsHoveredMobile(true)}
              onMouseLeave={() => setIsHoveredMobile(false)}
              className="rotate-[3deg] bg-white p-3.5 pb-11 shadow-2xl shadow-pink-900/20 border border-neutral-100 rounded-xs relative cursor-pointer"
            >
              <div
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-24 h-6 bg-white/80 backdrop-blur-xs shadow-xs border border-neutral-200/60 rotate-[-2deg] pointer-events-none"
                style={{ clipPath: "polygon(4% 0%, 96% 0%, 100% 100%, 0% 100%)" }}
              />

              <div className="w-[260px] h-[330px] bg-gradient-to-b from-[#fff4f8] to-[#ffe5f0] rounded-xs overflow-hidden relative border border-pink-100/70">
                <CharacterViewer3D isHovered={isHoveredMobile} />
              </div>

              <div className="font-this-is text-center text-3xl text-neutral-800 mt-2.5 tracking-wide select-none">
                Swastika
              </div>
            </div>
          </Tilt3D>
        </div>

        <div className="font-script text-[4.5rem] leading-none text-neutral-900 mb-6">
          {ABOUT.hello}
        </div>

        <ScrollReveal animation="3d-rise" className="w-full">
          <div className="w-full">
            <h2 className="script text-6xl md:text-8xl leading-none text-neutral-900 mb-4">
              about me
            </h2>
            <p className="text-[17px] leading-relaxed text-neutral-700">{ABOUT.intro}</p>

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
        <div className="absolute top-16 right-16 lg:right-28 xl:right-44 z-20 pointer-events-auto">
          <Tilt3D
            maxTilt={16}
            perspective={1000}
            scale={1.03}
            glare={true}
            glareMaxOpacity={0.25}
            className="cursor-pointer"
          >
            <div
              onMouseEnter={() => setIsHoveredDesktop(true)}
              onMouseLeave={() => setIsHoveredDesktop(false)}
              className="rotate-[6deg] hover:rotate-[2deg] transition-all duration-500 bg-white p-4.5 pb-16 shadow-2xl shadow-pink-900/25 border border-neutral-100 rounded-xs relative"
              style={{
                boxShadow:
                  "0 25px 50px -12px rgba(212,86,154,0.32), 0 12px 24px -8px rgba(0,0,0,0.1)",
              }}
            >
              <div
                className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-7 bg-white/80 backdrop-blur-xs shadow-sm border border-neutral-200/60 rotate-[-3deg] pointer-events-none"
                style={{ clipPath: "polygon(4% 0%, 96% 0%, 100% 100%, 0% 100%)" }}
              />

              <div className="w-[300px] h-[380px] bg-gradient-to-b from-[#fff3f8] to-[#ffe3ef] rounded-xs overflow-hidden relative border border-pink-100/70">
                <CharacterViewer3D isHovered={isHoveredDesktop} />
              </div>

              <div className="font-this-is absolute bottom-3.5 left-0 right-0 text-center text-4xl text-neutral-800 tracking-wide select-none">
                Swastika
              </div>
            </div>
          </Tilt3D>
        </div>

        <main className="relative z-10 flex min-h-screen items-center pl-16 md:pl-28 lg:pl-44 pr-8 lg:pr-16">
          <div className="w-full max-w-2xl py-20">
            <ScrollReveal animation="3d-rise">
              <section id="about">
                <h2 className="script text-6xl md:text-8xl leading-none text-neutral-900 mb-6 drop-shadow-xs">
                  about me
                </h2>

                <p className="text-[19px] leading-relaxed text-neutral-700 font-normal">
                  {ABOUT.intro}
                </p>

                <ul className="mt-8 space-y-3">
                  {ABOUT.education.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-base font-medium text-neutral-800">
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
