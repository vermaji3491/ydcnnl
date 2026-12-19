
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  Atom,
  BriefcaseBusiness,
  Brain,
  Users,
  GraduationCap,
} from "lucide-react";
import { departments } from "../data/departments";

const groups = [
  {
    title: "Science Departments",
    icon: Atom,
    categories: ["Science"],
  },
  {
    title: "Commerce & Technology",
    icon: BriefcaseBusiness,
    categories: ["Commerce & Business", "Technology"],
  },
  {
    title: "Competitive Preparation",
    icon: Brain,
    categories: ["Competitive Preparation"],
  },
  {
    title: "College Staff",
    icon: Users,
    categories: ["College Staff"],
  },
];

export default function DepartmentsDropdown({
  mobile = false,
  isTransparent = false,
  onNavigate,
}) {
  const [open, setOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
    onNavigate?.();
  };

  return (
    <div
      className={mobile ? "w-full" : "relative"}
      onMouseEnter={mobile ? undefined : () => setOpen(true)}
      onMouseLeave={mobile ? undefined : () => setOpen(false)}
    >
      <button
        type="button"
        onClick={() =>
          setOpen((value) => (mobile ? !value : true))
        }
        aria-expanded={open}
        aria-haspopup="true"
        className={
          mobile
            ? "mobile-dropdown-button"
            : `flex items-center gap-1 py-7 text-sm font-semibold transition-colors ${
                isTransparent
                  ? "text-white hover:text-gold"
                  : "text-slate-600 hover:text-navy"
              }`
        }
      >
        Departments
        <ChevronDown
          size={16}
          className={`transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          className={
            mobile
              ? "ml-4 border-l border-slate-200 pl-3"
              : "absolute left-0 top-full z-50 mt-2 w-[min(92vw,760px)] rounded-xl border border-gray-200 bg-white p-5 text-gray-800 shadow-2xl"
          }
        >
          {!mobile && (
            <div className="mb-4 border-b border-gray-200 pb-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em]
                            text-[#B77912]">
                Explore Academics
              </p>
              <h3 className="mt-1 text-xl font-bold text-[#0A2342]">
                Departments & Student Services
              </h3>
            </div>
          )}

          <Link
            to="/departments"
            onClick={closeMenu}
            className={
              mobile
                ? "mobile-sub-link font-semibold"
                : "mb-3 block rounded-md px-3 py-2 text-sm font-semibold text-[#0A2342] transition hover:bg-amber-50 hover:text-[#9A6200]"
            }
          >
            View all departments
          </Link>

          <div className={mobile ? "space-y-2" : "grid gap-5 sm:grid-cols-2"}>
            {groups.map((group) => {
              const GroupIcon = group.icon;

              const items = departments.filter((department) =>
                group.categories.includes(department.category)
              );

              return (
                <div key={group.title}>
                  <div
                    className={
                      mobile
                        ? "mb-1 flex items-center gap-2 text-sm font-bold text-[#0A2342]"
                        : "mb-2 flex items-center gap-2 text-sm font-bold text-[#0A2342]"
                    }
                  >
                    {!mobile && (
                      <GroupIcon size={18} className="text-[#D99416]" />
                    )}
                    {group.title}
                  </div>

                  <div className={mobile ? "ml-3 border-l border-slate-200 pl-3" : "space-y-1"}>
                    {items.map((department) => (
                      <Link
                        key={department.slug}
                        to={`/departments/${department.slug}`}
                        onClick={closeMenu}
                        className={
                          mobile
                            ? "mobile-sub-link"
                            : "block rounded-md px-3 py-2 text-sm transition hover:bg-amber-50 hover:text-[#9A6200]"
                        }
                      >
                        {department.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {!mobile && (
            <div className="mt-5 flex items-center gap-2 rounded-lg bg-[#0A2342] p-3 text-sm text-white">
              <GraduationCap size={22} className="shrink-0 text-[#FFB52E]" />
              <span>
                Discover our faculty, academic activities and student
                opportunities.
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
