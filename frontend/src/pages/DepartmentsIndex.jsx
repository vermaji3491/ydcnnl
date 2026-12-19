
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap } from "lucide-react";
import { departments } from "../data/departments";

export default function DepartmentsIndex() {
  const groups = [
    "Science",
    "Commerce & Business",
    "Technology",
    "Competitive Preparation",
    "College Staff",
  ];

  return (
    <main className="min-h-screen bg-[#F8F9FA]">
      <section className="bg-[#0A2342] px-5 py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="font-semibold uppercase tracking-widest text-[#FFB52E]">
            Yaduvanshi Degree College
          </p>
          <h1 className="mt-4 text-4xl font-bold md:text-6xl">
            Departments & Academics
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-gray-300">
            Explore our academic departments, meet faculty members,
            discover learning facilities and participate in student activities.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-12 px-5 py-14 md:px-10">
        {groups.map((group) => {
          const items = departments.filter(
            (department) => department.category === group
          );

          if (!items.length) return null;

          return (
            <div key={group}>
              <div className="mb-5 flex items-center gap-3">
                <GraduationCap className="text-[#D99416]" size={28} />
                <h2 className="text-2xl font-bold text-[#0A2342]">
                  {group}
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((department) => (
                  <Link
                    key={department.slug}
                    to={`/departments/${department.slug}`}
                    className="group rounded-xl border border-gray-200
                               bg-white p-6 shadow-sm transition
                               hover:-translate-y-1 hover:border-[#E58A00]
                               hover:shadow-lg"
                  >
                    <h3 className="text-lg font-bold text-[#0A2342]">
                      {department.name}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-gray-600">
                      {department.description}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-2
                                     font-semibold text-[#B77912]">
                      Explore Department
                      <ArrowRight
                        size={17}
                        className="transition group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
