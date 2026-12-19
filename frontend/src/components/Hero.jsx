import { useEffect, useState } from "react";
import {
  ArrowRight,
  PlayCircle,
  GraduationCap,
  Users,
  BookOpen,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { Link } from "react-router-dom";

const slides = [
  {
    id: "college",
    eyebrow: "Yaduvanshi Degree College",
    title: "Learn. Lead.",
    highlight: "Achieve.",
    description:
      "A place where quality education meets modern learning, personal growth and real opportunity.",
    primaryLabel: "Explore Programs",
    primaryPath: "/courses",
    secondaryLabel: "Apply for Admission",
    secondaryPath: "/admission/online-admission",
    highlights: [
      [GraduationCap, "Quality", "Education"],
      [Users, "Student", "Focused"],
      [BookOpen, "Modern", "Learning"],
    ],
  },
  
];

export default function Hero() {
  const slide = slides[0];

  return (
    <section
      className="relative isolate overflow-hidden bg-navy text-white"
      aria-roledescription="carousel"
      aria-label="Yaduvanshi College and careers"
    >
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          src="/images/college-bg.avif"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </div>

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,20,43,.94)_0%,rgba(5,25,51,.82)_48%,rgba(5,25,51,.24)_100%)]" />

      <div className="container-wide relative flex min-h-[650px] items-center py-20 pb-32 sm:min-h-[690px]">
          <div
            key={slide.id}
            className="max-w-4xl"
            aria-live="polite"
          >
            <p className="mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-gold">
              <span className="h-0.5 w-9 bg-gold" />
              {slide.eyebrow}
            </p>

            <h1 className="max-w-4xl text-5xl font-extrabold leading-[.98] sm:text-6xl lg:text-7xl">
              {slide.title}{" "}
              <span className="text-gold">{slide.highlight}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">
              {slide.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={slide.primaryPath} className="btn-gold">
                {slide.primaryLabel}
                <ArrowRight size={18} />
              </Link>

              <Link to={slide.secondaryPath} className="btn-outline">
                {slide.id === "college" && <PlayCircle size={18} />}
                {slide.secondaryLabel}
              </Link>
            </div>

            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-4 sm:gap-6">
              {slide.highlights.map(([Icon, title, subtitle]) => (
                <div key={title} className="flex items-center gap-2 sm:gap-3">
                  <Icon className="shrink-0 text-gold" size={25} />
                  <div>
                    <b className="block text-sm sm:text-base">{title}</b>
                    <span className="text-xs text-slate-300 sm:text-sm">{subtitle}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

      </div>
    </section>
  );
}