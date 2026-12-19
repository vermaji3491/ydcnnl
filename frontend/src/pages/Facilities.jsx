import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const facilities = [
  {
    title: "ICT Facilities",
    path: "/facilities/ict",
    description: "Explore the college's information and communication technology resources.",
  },
  {
    title: "Library",
    path: "/facilities/library",
    description: "Find information about library resources and study spaces.",
  },
  {
    title: "Sports Complex",
    path: "/facilities/sports-complex",
    description: "Discover sports grounds, courts and opportunities for students.",
  },
  {
    title: "Transportation",
    path: "/facilities/transportation",
    description: "Learn about transportation services for the college community.",
  },
  {
    title: "National Service Scheme",
    path: "/facilities/nss",
    description: "Explore student volunteering and community engagement through NSS.",
  },
  {
    title: "Wi-Fi Enabled Campus",
    path: "/facilities/wifi",
    description: "Learn about internet access and digital learning across campus.",
  },
  {
    title: "Conference & Workshop",
    path: "/facilities/conference-workshop",
    description: "See how academic conferences, workshops and events are supported.",
  },
  {
    title: "Competitive Exam Preparation",
    path: "/facilities/competitive-exam",
    description: "Find out about guided learning and practice for competitive examinations.",
  },
];

const laboratories = [
  ["Physics Laboratory", "/facilities/laboratories/physics-lab"],
  ["Chemistry Laboratory", "/facilities/laboratories/chemistry-lab"],
  ["Biology Laboratory", "/facilities/laboratories/biology-lab"],
  ["Computer Laboratory", "/facilities/laboratories/computer-lab"],
  ["Geography Laboratory", "/facilities/laboratories/geography-lab"],
].map(([title, path]) => ({ title, path }));

function FacilityLinks({ items }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ title, path, description }) => (
        <Link
          key={path}
          to={path}
          className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg"
        >
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-lg font-bold text-[#0A2342]">{title}</h3>
            <ArrowRight
              size={19}
              className="shrink-0 text-amber-700 transition group-hover:translate-x-1"
            />
          </div>
          {description && (
            <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
          )}
        </Link>
      ))}
    </div>
  );
}

export default function Facilities() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <section className="bg-gradient-to-br from-[#07182e] via-[#0A2342] to-[#1d4d74] px-5 py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold uppercase tracking-[0.18em] text-amber-300">
            Campus resources
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
            Facilities
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
            Explore the learning, research, recreation and student-support
            facilities available at Yaduvanshi Degree College.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="campus-facilities-heading"
        className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20"
      >
        <h2
          id="campus-facilities-heading"
          className="mb-7 text-2xl font-black text-[#0A2342]"
        >
          Campus Facilities
        </h2>
        <FacilityLinks items={facilities} />
      </section>

      <section
        aria-labelledby="laboratories-heading"
        className="bg-white px-5 py-14 md:px-10 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <h2
            id="laboratories-heading"
            className="mb-7 text-2xl font-black text-[#0A2342]"
          >
            Laboratories
          </h2>
          <FacilityLinks items={laboratories} />
        </div>
      </section>
    </div>
  );
}
