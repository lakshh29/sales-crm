import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Play, Users, TrendingUp, Target } from "lucide-react";

export default function LandingPage() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);

  const sections = useMemo(
    () => [
      {
        id: "hero",
        title: "Your CRM, Reimagined",
        subtitle:
          "Manage leads, deals, and customers in one powerful platform that drives real results.",
        cta: "Start Free Trial",
        secondaryCta: "Watch Demo",
        image:
          "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
        icon: <Target className="w-8 h-8" />,
        gradient: "from-blue-900/90 to-purple-900/90",
      },
      {
        id: "leads",
        title: "Capture & Track Leads",
        subtitle:
          "Never miss an opportunity. Collect leads from multiple channels and track them in real-time with intelligent automation.",
        cta: "View Lead Management",
        secondaryCta: "Learn More",
        image:
          "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
        icon: <Users className="w-8 h-8" />,
        gradient: "from-emerald-900/90 to-teal-900/90",
      },
      {
        id: "deals",
        title: "Close Deals Faster",
        subtitle:
          "Visual pipelines that help your sales team move deals from prospect to win with unprecedented efficiency.",
        cta: "Explore Pipelines",
        secondaryCta: "See Features",
        image:
          "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
        icon: <TrendingUp className="w-8 h-8" />,
        gradient: "from-orange-900/90 to-red-900/90",
      },
      {
        id: "contacts",
        title: "Organize Contacts",
        subtitle:
          "Build stronger relationships. Keep every interaction and detail in one place with smart contact management.",
        cta: "See Contact Tools",
        secondaryCta: "Try Now",
        image:
          "https://images.pexels.com/photos/3182765/pexels-photo-3182765.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
        icon: <Play className="w-8 h-8" />,
        gradient: "from-indigo-900/90 to-blue-900/90",
      },
    ],
    []
  );

  // IntersectionObserver → update active dot
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sectionRefs.current.findIndex(
              (el) => el === entry.target
            );
            if (idx !== -1) setActive(idx);
          }
        });
      },
      { threshold: 0.6 }
    );

    sectionRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [sections.length]);

  // Auto-scroll every 5s
  useEffect(() => {
    let paused = false;
    let resumeTO: NodeJS.Timeout;

    const pause = () => {
      paused = true;
      clearTimeout(resumeTO);
      resumeTO = setTimeout(() => (paused = false), 4000);
    };

    const onWheel = () => pause();
    const onTouch = () => pause();

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });

    const interval = setInterval(() => {
      if (paused) return;
      const next = (active + 1) % sections.length;
      sectionRefs.current[next]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(resumeTO);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouch);
    };
  }, [active, sections.length]);

  const scrollTo = (idx: number) => {
    sectionRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  };

  return (
    <div
      className="h-screen overflow-y-hidden snap-y snap-mandatory scroll-smooth relative 
      text-white bg-gray-900 custom-scrollbar"
      aria-label="Auto-scroll landing page"
    >
      {/* Dot Navigation */}
      <nav className="fixed left-[35rem] bottom-6  -translate-x-1/2 flex  flex-row gap-4 z-20">
        {sections.map((s, i) => (
          <div key={s.id} className="flex items-center group justify-center">
            {/* Tooltip: visible by default, hidden on hover */}
            {/* <div className="block group-hover:hidden mb-3 px-3 py-1 bg-black/80 backdrop-blur-sm rounded-md text-sm font-medium whitespace-nowrap transition-all duration-300">
        {s.title}
      </div> */}
            <button
              aria-label={`Go to ${s.id}`}
              className={`w-4 h-4 rounded-full border-2 transition-all duration-300 relative overflow-hidden ${
                active === i
                  ? "bg-white border-white shadow-lg shadow-white/25 scale-125"
                  : "border-white/60 hover:scale-110 hover:border-white/80 bg-white/10"
              }`}
              onClick={() => scrollTo(i)}
            >
              {active === i && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
              )}
            </button>
          </div>
        ))}
      </nav>

      {/* Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-1 bg-white/10 z-20">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ease-out"
          style={{ width: `${((active + 1) / sections.length) * 100}%` }}
        ></div>
      </div>

      {/* Sections */}
      {sections.map((s, i) => (
        <section
          ref={(el) => (sectionRefs.current[i] = el)}
          id={s.id}
          key={s.id}
          style={{
            backgroundImage: s.image ? `url(${s.image})` : undefined,
          }}
          className="h-screen snap-start flex items-center justify-center
            bg-cover bg-center bg-no-repeat relative overflow-hidden"
        >
          {/* Gradient Overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${s.gradient} backdrop-blur-[1px]`}
          ></div>

          {/* Animated Background Elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-white rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 shadow-2xl">
                {s.icon}
              </div>
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                {s.title}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-white/90 mb-12 leading-relaxed max-w-3xl mx-auto font-light">
              {s.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                className="group px-8 py-4 bg-white text-gray-900 rounded-full font-semibold text-lg
                transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-white/25
                flex items-center justify-center gap-2"
              >
                {s.cta}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold text-lg
                border border-white/20 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-xl
                flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5" />
                {s.secondaryCta}
              </button>
            </div>

            {/* Section Indicator */}
            {/* <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
              <div className="flex items-center gap-2 px-4 py-2 bg-black/20 backdrop-blur-sm rounded-full border border-white/20">
                <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                <span className="text-sm font-medium">
                  {i + 1} / {sections.length}
                </span>
              </div>
            </div> */}
          </div>
        </section>
      ))}

     
    </div>
  );
}
