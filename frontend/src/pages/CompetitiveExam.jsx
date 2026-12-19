import {
  ArrowRight,
  BookOpenCheck,
  Brain,
  CalendarDays,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Lightbulb,
  Target,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const examAreas = [
  {
    icon: Target,
    title: "Quantitative aptitude",
    description: "Build confidence with numerical ability, calculations and problem-solving practice.",
  },
  {
    icon: Brain,
    title: "Reasoning",
    description: "Strengthen logical thinking through analytical questions, patterns and puzzles.",
  },
  {
    icon: BookOpenCheck,
    title: "English & communication",
    description: "Practise comprehension, vocabulary, grammar and clear communication.",
  },
  {
    icon: Lightbulb,
    title: "General awareness",
    description: "Revise general knowledge and current-awareness topics for competitive tests.",
  },
  {
    icon: GraduationCap,
    title: "Subject-based preparation",
    description: "Review core concepts and practise questions across students' academic subjects.",
  },
];

const learningSteps = [
  ["Learn", "Understand key concepts and methods with guided teaching."],
  ["Practise", "Apply what you learn through topic-wise questions and timed exercises."],
  ["Take the test", "Attempt the weekly Saturday aptitude exam across competitive-exam areas."],
  ["Review", "Identify strengths, discuss mistakes and plan what to revise next."],
];

export default function CompetitiveExam() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07182e] via-[#0A2342] to-[#1d4d74] px-5 py-20 text-white md:py-28">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10 shadow-[0_0_0_45px_rgba(255,255,255,0.03),0_0_0_90px_rgba(255,255,255,0.02)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-white/10 px-4 py-2 text-sm font-bold text-amber-200">
              <CalendarDays size={17} /> FACILITIES &amp; STUDENT SUPPORT
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Prepare with purpose.
              <span className="block text-amber-300">Practise every Saturday.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
              Build skills for competitive examinations through guided teaching,
              regular practice and a weekly aptitude exam covering a broad range
              of subjects.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm"><CalendarDays size={16} className="text-amber-300" /> Every Saturday</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm"><Users size={16} className="text-amber-300" /> Open to students</span>
            </div>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/10 p-7 shadow-2xl backdrop-blur-sm sm:p-9">
            <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-amber-400 text-[#0A2342]">
              <Target size={30} />
            </div>
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-amber-200">Weekly aptitude exam</p>
            <h2 className="mt-3 text-3xl font-extrabold">Learn. Attempt. Improve.</h2>
            <p className="mt-4 leading-7 text-slate-200">
              A consistent practice routine helps you strengthen fundamentals,
              manage time and approach unfamiliar questions with confidence.
            </p>
            <div className="mt-7 flex items-center gap-3 border-t border-white/15 pt-5 text-sm text-slate-200">
              <Clock3 size={19} className="shrink-0 text-amber-300" />
              Check official college announcements for the exam schedule and participation details.
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="font-bold uppercase tracking-[0.18em] text-amber-700">What you can prepare</p>
          <h2 className="mt-3 text-3xl font-black text-[#0A2342] sm:text-4xl">A broad foundation for competitive exams</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Sessions combine common aptitude skills with subject-based practice
            to support students from different academic backgrounds.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {examAreas.map(({ icon: Icon, title, description }, index) => (
            <article key={title} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-amber-50 text-amber-700 transition group-hover:bg-amber-500 group-hover:text-white">
                <Icon size={24} />
              </div>
              <div className="mt-5 flex items-center gap-3">
                <span className="text-xs font-black text-amber-700">0{index + 1}</span>
                <h3 className="text-lg font-extrabold text-[#0A2342]">{title}</h3>
              </div>
              <p className="mt-3 leading-7 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="font-bold uppercase tracking-[0.18em] text-amber-700">A simple learning cycle</p>
            <h2 className="mt-3 text-3xl font-black text-[#0A2342] sm:text-4xl">Preparation that keeps moving forward</h2>
            <p className="mt-5 leading-7 text-slate-600">
              Regular teaching and practice can help turn preparation into a
              steady habit. Focus on progress, review and learning from each attempt.
            </p>
            <Link to="/departments/saturday-aptitude-test" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#0A2342] px-5 py-3 font-bold text-white transition hover:bg-[#173c64]">
              Explore aptitude practice <ArrowRight size={18} />
            </Link>
          </div>
          <div className="space-y-4">
            {learningSteps.map(([title, description], index) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-amber-100 font-black text-amber-800">{index + 1}</div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0A2342]">{title}</h3>
                  <p className="mt-1 leading-7 text-slate-600">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 rounded-3xl bg-amber-50 p-7 sm:p-10 md:flex-row md:items-center">
          <div className="flex gap-4">
            <CheckCircle2 size={28} className="mt-1 shrink-0 text-amber-700" />
            <div>
              <h2 className="text-2xl font-black text-[#0A2342]">Ready to begin?</h2>
              <p className="mt-2 max-w-2xl leading-7 text-slate-600">
                Watch college announcements for confirmed timings, registration
                instructions and subject coverage for each Saturday exam.
              </p>
            </div>
          </div>
          <Link to="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 font-extrabold text-white transition hover:bg-amber-600">
            Contact the college <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
