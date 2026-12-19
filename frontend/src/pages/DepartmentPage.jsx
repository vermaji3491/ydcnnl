// src/pages/DepartmentPage.jsx
import { Link, useParams, useLocation } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, BookOpen, CalendarDays, ChartNoAxesColumnIncreasing,
  ClipboardList, FlaskConical, GraduationCap, History, NotebookText, Phone,
  Trophy, Users, Building2, ChevronRight, House, FileText, CheckCircle2,
  Lightbulb, Target, Sparkles, BriefcaseBusiness, Award, Quote, Microscope, X, MapPin, Mail,
} from "lucide-react";
import {
  departments,
  getDepartmentBySlug,
  getDepartmentPage,
  getDepartmentPageContent,
  getFacultyForDepartment,
  getHodForDepartment,
} from "../data/departments";

const iconMap = {
  "book-open": BookOpen,
  users: Users,
  "graduation-cap": GraduationCap,
  "notebook-text": NotebookText,
  "flask-conical": FlaskConical,
  "calendar-days": CalendarDays,
  trophy: Trophy,
  history: History,
  "chart-no-axes-column-increasing": ChartNoAxesColumnIncreasing,
  "clipboard-list": ClipboardList,
  phone: Phone,
  "building-2": Building2,
};

const styles = `
  .yd-dept-page{--yd-navy:#0A2342;--yd-gold:#E58A00;--yd-orange:#FF9F1C;--yd-ink:#253246;--yd-muted:#687589;--yd-line:#e6ebf2;--yd-soft:#f5f8fc;color:var(--yd-ink);font-family:inherit;background:#fff;min-height:70vh}
  .yd-dept-page *{box-sizing:border-box}
  .yd-dept-wrap{width:min(1160px,calc(100% - 40px));margin:0 auto}
  .yd-dept-hero{position:relative;overflow:hidden;background:linear-gradient(120deg,#07182e 0%,#0A2342 62%,#173c64 100%);color:#fff;padding:76px 0 68px}
  .yd-dept-hero:before{content:"";position:absolute;width:390px;height:390px;border:1px solid rgba(255,255,255,.11);border-radius:50%;right:-90px;top:-175px;box-shadow:0 0 0 42px rgba(255,255,255,.025),0 0 0 88px rgba(255,255,255,.02)}
  .yd-dept-hero:after{content:"";position:absolute;width:240px;height:240px;background:rgba(229,138,0,.13);filter:blur(2px);border-radius:50%;right:18%;bottom:-190px}
  .yd-dept-hero-inner{position:relative;z-index:1}
  .yd-dept-eyebrow{display:inline-flex;align-items:center;gap:8px;color:#ffd18a;text-transform:uppercase;letter-spacing:.14em;font-size:12px;font-weight:800;margin-bottom:17px}
  .yd-dept-hero h1{font-size:clamp(32px,5vw,54px);line-height:1.12;letter-spacing:-.035em;max-width:850px;margin:0 0 18px;font-weight:800}
  .yd-dept-hero p{max-width:760px;color:#dce6f2;font-size:16px;line-height:1.8;margin:0}
  .yd-dept-breadcrumb{display:flex;align-items:center;flex-wrap:wrap;gap:8px;font-size:13px;color:#c3d1e0;margin-bottom:25px}
  .yd-dept-breadcrumb a{color:#fff;text-decoration:none}
  .yd-dept-breadcrumb a:hover{color:#ffd18a}
  .yd-dept-content{padding:54px 0 70px}
  .yd-dept-section-head{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:24px}
  .yd-dept-kicker{font-size:12px;font-weight:800;letter-spacing:.13em;text-transform:uppercase;color:#c06e00;margin-bottom:9px}
  .yd-dept-section-head h2,.yd-dept-copy h2{font-size:clamp(24px,3vw,34px);line-height:1.2;color:var(--yd-navy);margin:0;font-weight:800;letter-spacing:-.025em}
  .yd-dept-section-head p{max-width:560px;margin:10px 0 0;color:var(--yd-muted);line-height:1.7}
  .yd-dept-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
  .yd-dept-card{display:flex;flex-direction:column;min-height:205px;border:1px solid var(--yd-line);border-radius:17px;padding:23px;background:#fff;text-decoration:none;color:inherit;transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease}
  .yd-dept-card:hover{transform:translateY(-4px);border-color:#e7b96b;box-shadow:0 15px 35px rgba(10,35,66,.09)}
  .yd-dept-card-icon{width:46px;height:46px;display:grid;place-items:center;border-radius:13px;background:#fff3df;color:#a95c00;margin-bottom:18px}
  .yd-dept-card h3{font-size:17px;color:var(--yd-navy);margin:0 0 9px;font-weight:800}
  .yd-dept-card p{font-size:13.5px;line-height:1.65;color:var(--yd-muted);margin:0 0 18px}
  .yd-dept-card-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto;color:#a85c00;font-size:13px;font-weight:800}
  .yd-dept-layout{display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:28px;align-items:start}
  .yd-dept-copy{border:1px solid var(--yd-line);border-radius:18px;padding:clamp(22px,4vw,36px);background:#fff}
  .yd-dept-copy .yd-dept-lead{font-size:16px;line-height:1.85;color:#536176;margin:17px 0 28px}
  .yd-dept-copy h3{font-size:18px;color:var(--yd-navy);margin:28px 0 11px}
  .yd-dept-copy p{line-height:1.8;color:#59677a;margin:0}
  .yd-dept-copy ul{padding-left:21px;margin:12px 0 0;color:#59677a}
  .yd-dept-copy li{padding:5px 0;line-height:1.65}
  .yd-dept-sidebar{border:1px solid var(--yd-line);border-radius:18px;padding:22px;background:var(--yd-soft)}
  .yd-dept-sidebar h3{font-size:17px;color:var(--yd-navy);margin:0 0 13px}
  .yd-dept-side-link{display:flex;align-items:center;justify-content:space-between;gap:10px;text-decoration:none;color:#4d5b6e;padding:11px 0;border-bottom:1px solid #e1e8f1;font-size:13px;font-weight:700}
  .yd-dept-side-link:last-child{border-bottom:0}
  .yd-dept-side-link:hover,.yd-dept-side-link.active{color:#a85c00}
  .yd-dept-callout{display:flex;gap:14px;align-items:flex-start;padding:19px;border-radius:15px;background:#fff7e9;border:1px solid #f5dfb7;margin-top:25px}
  .yd-dept-callout svg{color:#a85c00;flex-shrink:0;margin-top:2px}
  .yd-dept-callout strong{display:block;color:var(--yd-navy);margin-bottom:5px}
  .yd-dept-callout p{font-size:13px;line-height:1.65;color:#6b5a40}
  .yd-dept-back{display:inline-flex;align-items:center;gap:8px;color:#a85c00;text-decoration:none;font-weight:800;font-size:13px;margin-bottom:22px}
  .yd-dept-back:hover{color:var(--yd-navy)}
  .yd-dept-pills{display:flex;flex-wrap:wrap;gap:9px;margin-top:22px}
  .yd-dept-pill{display:inline-flex;align-items:center;gap:7px;padding:9px 12px;border:1px solid rgba(255,255,255,.18);border-radius:999px;background:rgba(255,255,255,.07);font-size:12px;color:#f4f7fb}
  .yd-dept-highlights{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px;margin:0 0 40px}
  .yd-dept-highlight{padding:19px;border-radius:14px;background:var(--yd-soft);border:1px solid var(--yd-line)}
  .yd-dept-highlight svg{color:#bc7008;margin-bottom:12px}
  .yd-dept-highlight strong{display:block;color:var(--yd-navy);font-size:14px;line-height:1.45}
  .yd-dept-empty{padding:40px 24px;text-align:center;border:1px solid var(--yd-line);border-radius:18px;background:var(--yd-soft)}
  .yd-dept-empty h2{color:var(--yd-navy);margin:0 0 10px}
  .yd-dept-empty p{color:var(--yd-muted);line-height:1.7}
  .yd-dept-button{display:inline-flex;align-items:center;gap:9px;padding:12px 17px;border-radius:10px;background:var(--yd-gold);color:#fff;text-decoration:none;font-weight:800;font-size:13px}
  .yd-dept-button:hover{background:#bd7000}

  .yd-faculty-intro{margin:46px 0 22px}.yd-faculty-intro p{max-width:600px;color:var(--yd-muted);line-height:1.7;margin:10px 0 0}
  .yd-faculty-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:19px}
  .yd-faculty-card{overflow:hidden;border:1px solid var(--yd-line);border-radius:18px;background:#fff;box-shadow:0 8px 22px rgba(10,35,66,.05);transition:transform .25s ease,box-shadow .25s ease}
  .yd-faculty-card:hover{transform:translateY(-6px);box-shadow:0 18px 36px rgba(10,35,66,.13)}
  .yd-faculty-photo-wrap{position:relative;overflow:hidden;height:250px;background:#e8edf4}
  .yd-faculty-avatar{display:grid;place-items:center;width:100%;height:100%;background:radial-gradient(circle at 75% 22%,#456b91 0,transparent 30%),linear-gradient(135deg,#102c4a,#315779);color:#fff;font-size:58px;font-weight:800;letter-spacing:.04em}
  .yd-faculty-card:hover .yd-faculty-avatar{background:radial-gradient(circle at 75% 22%,#577da2 0,transparent 30%),linear-gradient(135deg,#163757,#3a668e)}
  .yd-faculty-badge{position:absolute;left:14px;bottom:14px;background:#fff;color:#8d4d00;border-radius:999px;padding:7px 10px;font-size:11px;font-weight:800}
  .yd-faculty-info{padding:20px}.yd-faculty-info h3{color:var(--yd-navy);font-size:18px;margin:0 0 5px;font-weight:800}
  .yd-faculty-role{color:#a65b00;font-size:13px;font-weight:800;margin-bottom:15px}.yd-faculty-meta{display:grid;gap:10px}
  .yd-faculty-meta-row{display:flex;gap:9px;color:#59677a;font-size:12.5px;line-height:1.5}.yd-faculty-meta-row svg{color:#bc7008;flex-shrink:0}
  .yd-hod-panel{display:grid;grid-template-columns:240px minmax(0,1fr);gap:26px;align-items:center;border:1px solid #f0d9b2;border-radius:20px;padding:24px;background:linear-gradient(120deg,#fff8ec,#fff 70%);margin:0 0 42px}
  .yd-hod-avatar{width:100%;height:285px;border-radius:15px}
  .yd-hod-label{display:flex;align-items:center;gap:7px;font-size:11px;text-transform:uppercase;letter-spacing:.12em;font-weight:900;color:#a45a00;margin-bottom:12px}
  .yd-hod-copy h2{color:var(--yd-navy);font-size:clamp(24px,3vw,32px);margin:0 0 6px}.yd-hod-role{font-weight:800;color:#9c5b08;font-size:14px;margin-bottom:15px}
  .yd-hod-credentials{display:flex;flex-wrap:wrap;gap:9px}
  .yd-hod-credential{display:inline-flex;align-items:center;gap:7px;padding:8px 10px;border:1px solid #f0d9b2;border-radius:9px;background:#fff;font-size:12px;color:#5b6574;font-weight:700}
  .yd-profile-note{font-size:12px;line-height:1.6;color:#7a8797;margin:12px 0 0}
  .yd-lab-shortcut{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:22px 24px;margin-top:28px;border-radius:17px;background:#0A2342;color:#fff;text-decoration:none;transition:transform .2s ease,background .2s ease}
  .yd-lab-shortcut:hover{transform:translateY(-3px);background:#12365e}.yd-lab-shortcut-main{display:flex;align-items:center;gap:15px}
  .yd-lab-shortcut-icon{display:grid;place-items:center;flex-shrink:0;width:48px;height:48px;border-radius:13px;background:rgba(255,255,255,.12);color:#ffd18a}
  .yd-lab-shortcut strong{display:block;font-size:16px;margin-bottom:4px}.yd-lab-shortcut span{font-size:13px;line-height:1.5;color:#d8e3ef}

  .yd-faculty-photo-button{display:block;position:relative;width:100%;height:100%;padding:0;border:0;background:transparent;cursor:zoom-in;text-align:left}
  .yd-faculty-photo-button:focus-visible{outline:3px solid #e58a00;outline-offset:-3px}
  .yd-faculty-view-hint{position:absolute;right:13px;top:13px;z-index:2;background:rgba(7,24,46,.84);color:#fff;border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:8px 11px;font-size:11px;font-weight:800;opacity:0;transform:translateY(-4px);transition:.2s}
  .yd-faculty-photo-button:hover .yd-faculty-view-hint,.yd-faculty-photo-button:focus-visible .yd-faculty-view-hint{opacity:1;transform:translateY(0)}
  .yd-profile-modal{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:22px;background:rgba(4,15,30,.78);backdrop-filter:blur(8px)}
  .yd-profile-modal-card{position:relative;display:grid;grid-template-columns:minmax(230px, .82fr) minmax(280px,1.18fr);width:min(850px,100%);max-height:min(88vh,760px);overflow:auto;background:#fff;border-radius:24px;box-shadow:0 30px 100px rgba(0,0,0,.35)}
  .yd-profile-modal-avatar{display:grid;place-items:center;width:100%;min-height:390px;height:100%;max-height:650px;background:radial-gradient(circle at 75% 22%,#456b91 0,transparent 30%),linear-gradient(135deg,#102c4a,#315779);color:#fff;font-size:86px;font-weight:800;letter-spacing:.04em}
  .yd-profile-modal-body{padding:clamp(24px,4vw,42px);align-self:center}
  .yd-profile-modal-kicker{display:inline-flex;align-items:center;gap:7px;color:#a45a00;font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:.12em;margin-bottom:13px}
  .yd-profile-modal-body h2{color:#0A2342;font-size:clamp(25px,4vw,36px);line-height:1.15;margin:0 0 8px}
  .yd-profile-modal-role{font-weight:800;color:#a45a00;margin-bottom:20px}
  .yd-profile-modal-body p{color:#59677a;line-height:1.8;font-size:14px;margin:18px 0}
  .yd-profile-modal-facts{display:grid;gap:11px;padding:17px;border-radius:14px;background:#f5f8fc;border:1px solid #e6ebf2}
  .yd-profile-modal-fact{display:flex;align-items:flex-start;gap:10px;color:#536176;font-size:13px;line-height:1.6}
  .yd-profile-modal-fact svg{color:#b96d00;flex-shrink:0;margin-top:2px}
  .yd-profile-modal-close{position:absolute;right:14px;top:14px;z-index:3;display:grid;place-items:center;width:42px;height:42px;border:1px solid #e6ebf2;border-radius:50%;background:#fff;color:#0A2342;cursor:pointer;box-shadow:0 5px 20px rgba(0,0,0,.13)}
  .yd-profile-modal-close:hover{background:#fff3df;color:#9c5b08}
  .yd-dept-menu-trigger{display:flex;align-items:center;gap:7px;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer}
  .yd-facility-hero{position:relative;overflow:hidden;background:linear-gradient(125deg,#07182e,#0A2342 62%,#204b75);color:#fff;padding:70px 0 62px}
  .yd-facility-hero h1{font-size:clamp(32px,5vw,52px);line-height:1.12;margin:0 0 16px;letter-spacing:-.03em}
  .yd-facility-hero p{max-width:740px;color:#dbe6f2;line-height:1.8;margin:0}
  .yd-facility-panel{display:grid;grid-template-columns:1.1fr .9fr;gap:30px;align-items:start;padding:48px 0 68px}
  .yd-facility-panel-card{border:1px solid #e6ebf2;border-radius:20px;padding:28px;background:#fff;box-shadow:0 10px 30px rgba(10,35,66,.05)}
  .yd-facility-panel-card h2{color:#0A2342;font-size:25px;margin:0 0 15px}.yd-facility-panel-card p,.yd-facility-panel-card li{color:#59677a;line-height:1.8;font-size:14px}
  .yd-facility-panel-card ul{padding-left:20px}.yd-facility-quicklinks{display:grid;gap:10px}
  .yd-facility-quicklink{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px;border:1px solid #e6ebf2;border-radius:12px;text-decoration:none;color:#0A2342;font-weight:800;font-size:13px}
  .yd-facility-quicklink:hover{border-color:#e5b86b;background:#fff8ec;color:#985600}
  @media(max-width:650px){.yd-profile-modal{padding:12px}.yd-profile-modal-card{grid-template-columns:1fr;max-height:92vh;border-radius:18px}.yd-profile-modal-avatar{height:220px;min-height:220px;max-height:220px}.yd-profile-modal-body{padding:22px}.yd-facility-panel{grid-template-columns:1fr;padding:32px 0 50px}}

  @media(max-width:900px){.yd-dept-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.yd-dept-layout{grid-template-columns:minmax(0,1fr) 250px}.yd-dept-highlights{grid-template-columns:repeat(2,minmax(0,1fr))}.yd-dept-hero{padding:62px 0 56px}.yd-faculty-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.yd-hod-panel{grid-template-columns:210px minmax(0,1fr)}}
  @media(max-width:680px){.yd-dept-wrap{width:min(100% - 28px,1160px)}.yd-dept-grid,.yd-dept-layout{grid-template-columns:1fr}.yd-dept-section-head{display:block}.yd-dept-content{padding:38px 0 50px}.yd-dept-hero{padding:48px 0 44px}.yd-dept-hero p{font-size:14px}.yd-dept-card{min-height:unset}.yd-dept-sidebar{order:-1}.yd-dept-highlights{gap:10px}.yd-dept-highlight{padding:14px}.yd-faculty-grid{grid-template-columns:1fr}.yd-faculty-photo-wrap{height:280px}.yd-hod-panel{grid-template-columns:1fr;padding:17px;gap:18px}.yd-hod-avatar{height:300px;max-width:350px;margin:0 auto}.yd-lab-shortcut{padding:17px;align-items:flex-start}.yd-lab-shortcut-main{align-items:flex-start}}
`;

const labFacilityMap = {
  physics: { slug: "physics-lab", title: "Physics Laboratory", short: "Physics Lab", description: "Practical learning in mechanics, measurements, electricity, magnetism and optics." },
  chemistry: { slug: "chemistry-lab", title: "Chemistry Laboratory", short: "Chemistry Lab", description: "Supervised chemical experiments, analytical methods and laboratory safety." },
  "life-sciences": { slug: "biology-lab", title: "Biology Laboratory", short: "Biology Lab", description: "Plant and animal biology practical work, specimens, models and supervised observation." },
  "computer-science": { slug: "computer-lab", title: "Computer Laboratory", short: "Computer Lab", description: "Computer systems, programming practice and digital learning activities." },
  geography: { slug: "geography-lab", title: "Geography Practical Lab", short: "Geography Lab", description: "Map interpretation, spatial exercises and geographic data practice." },
};

function getDepartmentPageHref(department, page) {
  if (page.slug === "laboratory" && labFacilityMap[department.slug]) {
    return `/facilities/laboratories/${labFacilityMap[department.slug].slug}`;
  }
  return `/departments/${department.slug}/${page.slug}`;
}

function DepartmentShell({ children }) {
  return <div className="yd-dept-page"><style>{styles}</style>{children}</div>;
}

function Breadcrumb({ items }) {
  return (
    <div className="yd-dept-breadcrumb">
      <Link to="/" aria-label="Home"><House size={14} /></Link>
      <ChevronRight size={13} />
      <Link to="/departments">Departments</Link>
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          <ChevronRight size={13} />
          {item.to ? <Link to={item.to}>{item.label}</Link> : <span>{item.label}</span>}
        </span>
      ))}
    </div>
  );
}

function DepartmentHero({ eyebrow, title, description, crumbs = [], pills = [] }) {
  return (
    <section className="yd-dept-hero">
      <div className="yd-dept-wrap yd-dept-hero-inner">
        <Breadcrumb items={crumbs} />
        <div className="yd-dept-eyebrow"><Sparkles size={15} /> {eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
        {!!pills.length && <div className="yd-dept-pills">{pills.map((pill) => <span className="yd-dept-pill" key={pill}><CheckCircle2 size={14} />{pill}</span>)}</div>}
      </div>
    </section>
  );
}

function DepartmentCard({ department }) {
  const Icon = department.slug === "saturday-aptitude-test" ? Target : department.slug.includes("staff") ? Users : BookOpen;
  return (
    <Link className="yd-dept-card" to={`/departments/${department.slug}`} key={department.slug}>
      <span className="yd-dept-card-icon"><Icon size={23} /></span>
      <h3>{department.name}</h3>
      <p>{department.description}</p>
      <span className="yd-dept-card-foot">Explore department <ArrowRight size={16} /></span>
    </Link>
  );
}

export function DepartmentIndex() {
  const academicDepartments = departments.filter((d) => !d.slug.includes("staff"));
  const serviceDepartments = departments.filter((d) => d.slug.includes("staff"));
  const aptitude = departments.filter((d) => d.slug === "saturday-aptitude-test");

  return (
    <DepartmentShell>
      <DepartmentHero
        eyebrow="Explore academics and support"
        title="Departments"
        description="Discover academic departments, learning resources, weekly aptitude practice and college support teams at Yaduvanshi Degree College."
        pills={["Academic information", "Student resources", "College support"]}
      />
      <main className="yd-dept-content">
        <div className="yd-dept-wrap">
          <div className="yd-dept-section-head">
            <div><div className="yd-dept-kicker">Academic departments</div><h2>Learn, explore and grow</h2><p>Choose a department to view its overview, faculty section, syllabus, study resources and related activities.</p></div>
          </div>
          <div className="yd-dept-grid">
            {academicDepartments.filter((d) => d.slug !== "saturday-aptitude-test").map((department) => <DepartmentCard department={department} key={department.slug} />)}
          </div>
          <div style={{ marginTop: 42 }} className="yd-dept-section-head">
            <div><div className="yd-dept-kicker">Weekly preparation</div><h2>Saturday Aptitude Test</h2><p>A dedicated space for competitive-exam practice, test notices and revision resources.</p></div>
          </div>
          <div className="yd-dept-grid">{aptitude.map((department) => <DepartmentCard department={department} key={department.slug} />)}</div>
          <div style={{ marginTop: 42 }} className="yd-dept-section-head">
            <div><div className="yd-dept-kicker">College operations</div><h2>Staff and administration</h2><p>Find the right support team for general college enquiries and office processes.</p></div>
          </div>
          <div className="yd-dept-grid">{serviceDepartments.map((department) => <DepartmentCard department={department} key={department.slug} />)}</div>
        </div>
      </main>
    </DepartmentShell>
  );
}


function FacultyAvatar({ name, className }) {
  const initials = name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return <div className={className} aria-hidden="true">{initials}</div>;
}

function FacultyDetails({ faculty, modal = false }) {
  const facts = [
    { label: "Qualification", value: faculty.qualification, Icon: GraduationCap },
    faculty.specialization && { label: "Specialization", value: faculty.specialization, Icon: Target },
    faculty.additionalCredentials?.length && {
      label: "Additional credentials",
      value: faculty.additionalCredentials.join(", "),
      Icon: Award,
    },
    faculty.experience && { label: "Experience", value: faculty.experience, Icon: BriefcaseBusiness },
  ].filter(Boolean);

  return modal ? (
    <div className="yd-profile-modal-facts">
      {facts.map(({ label, value, Icon }) => (
        <div className="yd-profile-modal-fact" key={label}>
          <Icon size={17} />
          <span><strong>{label}</strong><br />{value}</span>
        </div>
      ))}
    </div>
  ) : (
    <div className="yd-faculty-meta">
      {facts.map(({ label, value, Icon }) => (
        <div className="yd-faculty-meta-row" key={label}>
          <Icon size={16} />
          <span><strong>{label}:</strong> {value}</span>
        </div>
      ))}
    </div>
  );
}

function FacultyProfileModal({ faculty, onClose }) {
  const isHod = faculty.designation === "Head of Department";
  return (
    <div className="yd-profile-modal" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <motion.section className="yd-profile-modal-card" role="dialog" aria-modal="true" aria-label={`${faculty.name} faculty profile`} initial={{ opacity: 0, y: 20, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .22 }}>
        <button type="button" className="yd-profile-modal-close" onClick={onClose} aria-label="Close faculty profile"><X size={21} /></button>
        <FacultyAvatar name={faculty.name} className="yd-profile-modal-avatar" />
        <div className="yd-profile-modal-body">
          <div className="yd-profile-modal-kicker">{isHod ? <Quote size={15} /> : <Award size={15} />}{isHod ? " Head of Department" : " Faculty profile"}</div>
          <h2>{faculty.name}</h2>
          <div className="yd-profile-modal-role">{faculty.designation}</div>
          <FacultyDetails faculty={faculty} modal />
        </div>
      </motion.section>
    </div>
  );
}

function FacultyCard({ faculty, index }) {
  const [open, setOpen] = useState(false);
  const isHod = faculty.designation === "Head of Department";

  return <>
    <motion.article className="yd-faculty-card" initial={{ opacity: 0, y: 24, scale: .985 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: .45, delay: index * .07 }}>
      <div className="yd-faculty-photo-wrap">
        <button type="button" className="yd-faculty-photo-button" onClick={() => setOpen(true)} aria-label={`View profile of ${faculty.name}`}>
          <FacultyAvatar name={faculty.name} className="yd-faculty-avatar" />
          <span className="yd-faculty-view-hint">View profile ↗</span>
        </button>
        <span className="yd-faculty-badge"><Award size={13} style={{ display: "inline", verticalAlign: "middle" }} /> {isHod ? "Head of Department" : "Faculty profile"}</span>
      </div>
      <div className="yd-faculty-info">
        <h3>{faculty.name}</h3>
        <div className="yd-faculty-role">{faculty.designation}</div>
        <FacultyDetails faculty={faculty} />
        <button type="button" onClick={() => setOpen(true)} style={{ marginTop: 17, border: 0, padding: 0, background: "transparent", color: "#a45a00", fontWeight: 800, fontSize: 13, cursor: "pointer" }}>
          View full profile <ArrowRight size={14} style={{ display: "inline", verticalAlign: "middle" }} />
        </button>
      </div>
    </motion.article>
    {open && <FacultyProfileModal faculty={faculty} onClose={() => setOpen(false)} />}
  </>;
}

function FacultySection({ department }) {
  const faculty = getFacultyForDepartment(department.slug);
  return (
    <section aria-labelledby="department-faculty-title">
      <div className="yd-faculty-intro">
        <div>
          <div className="yd-dept-kicker">Meet our team</div>
          <h2 id="department-faculty-title" style={{ color: "var(--yd-navy)", fontSize: "clamp(24px,3vw,34px)", margin: 0 }}>Faculty Members</h2>
          <p>Meet the faculty and coordinators who support learning, practical work and student development.</p>
        </div>
      </div>
      {faculty.length ? (
        <div className="yd-faculty-grid">
          {faculty.map((member, index) => <FacultyCard faculty={member} index={index} key={`${member.name}-${index}`} />)}
        </div>
      ) : (
        <div className="yd-dept-empty">
          <h2>Faculty information coming soon</h2>
          <p>Faculty profiles for this department will be published when the details are available.</p>
        </div>
      )}
    </section>
  );
}

function HODMessage({ department }) {
  const [open, setOpen] = useState(false);
  const hod = getHodForDepartment(department.slug);
  if (!hod) return null;

  const credentials = [
    hod.qualification,
    hod.specialization && `Specialization: ${hod.specialization}`,
    ...(hod.additionalCredentials || []),
    hod.experience && `${hod.experience} experience`,
  ].filter(Boolean);

  return <>
    <section className="yd-hod-panel" aria-label="Head of Department profile">
      <button type="button" className="yd-faculty-photo-button" style={{ height: "auto", borderRadius: 15, overflow: "hidden" }} onClick={() => setOpen(true)} aria-label={`View profile of ${hod.name}`}>
        <FacultyAvatar name={hod.name} className="yd-hod-avatar yd-faculty-avatar" />
        <span className="yd-faculty-view-hint" style={{ opacity: 1, transform: "none" }}>View profile ↗</span>
      </button>
      <div className="yd-hod-copy">
        <div className="yd-hod-label"><Quote size={15} /> Head of Department</div>
        <h2>{hod.name}</h2>
        <div className="yd-hod-role">{hod.designation}</div>
        <div className="yd-hod-credentials">
          {credentials.map((credential) => <span className="yd-hod-credential" key={credential}><GraduationCap size={15} /> {credential}</span>)}
        </div>
      </div>
    </section>
    {open && <FacultyProfileModal faculty={hod} onClose={() => setOpen(false)} />}
  </>;
}

export function DepartmentHome() {
  const { departmentSlug } = useParams();
  const department = getDepartmentBySlug(departmentSlug);

  if (!department) return <DepartmentNotFound />;

  return (
    <DepartmentShell>
      <DepartmentHero
        eyebrow={department.category}
        title={department.name}
        description={department.description}
        crumbs={[{ label: department.shortName }]}
        pills={department.highlights.slice(0, 3)}
      />
      <main className="yd-dept-content">
        <div className="yd-dept-wrap">
          <Link to="/departments" className="yd-dept-back"><ArrowLeft size={16} /> All departments</Link>
          <div className="yd-dept-highlights">
            {department.highlights.slice(0, 4).map((item, index) => {
              const Icon = [Target, Lightbulb, BookOpen, GraduationCap][index % 4];
              return <div className="yd-dept-highlight" key={item}><Icon size={22} /><strong>{item}</strong></div>;
            })}
          </div>
          <HODMessage department={department} />
          <div className="yd-dept-section-head">
            <div><div className="yd-dept-kicker">Department resources</div><h2>Explore {department.shortName}</h2><p>Choose a section below for more information and learning resources.</p></div>
          </div>
          <div className="yd-dept-grid">
            {department.pages.map((page) => {
              const Icon = iconMap[page.icon] || FileText;
              return (
                <Link className="yd-dept-card" to={getDepartmentPageHref(department, page)} key={page.slug}>
                  <span className="yd-dept-card-icon"><Icon size={23} /></span>
                  <h3>{page.label}</h3>
                  <p>{getDepartmentPageContent(department, page.slug)?.intro || `View ${page.label.toLowerCase()} information for the ${department.shortName} department.`}</p>
                  <span className="yd-dept-card-foot">View section <ArrowRight size={16} /></span>
                </Link>
              );
            })}
          </div>
          <FacultySection department={department} />
          {department.pages.some((page) => page.slug === "laboratory") && <Link className="yd-lab-shortcut" to={`/facilities/laboratories/${labFacilityMap[department.slug]?.slug || "biology-lab"}`}><div className="yd-lab-shortcut-main"><span className="yd-lab-shortcut-icon"><Microscope size={25}/></span><div><strong>Explore the Laboratory</strong><span>View practical learning areas, facilities and laboratory safety guidance.</span></div></div><ArrowRight size={21}/></Link>}
        </div>
      </main>
    </DepartmentShell>
  );
}

export function DepartmentSubpage() {
  const { departmentSlug, pageSlug } = useParams();
  const department = getDepartmentBySlug(departmentSlug);
  const page = getDepartmentPage(department, pageSlug);
  const content = getDepartmentPageContent(department, pageSlug);

  if (!department || !page) return <DepartmentNotFound />;

  const title = content?.title || `${page.label} — ${department.shortName}`;
  const intro = content?.intro || `This section provides information and resources related to ${page.label.toLowerCase()} for the ${department.shortName} department.`;
  const sections = content?.sections || [
    { heading: "Information", body: `Use this section for verified ${page.label.toLowerCase()} information published by the ${department.shortName} department.` },
    { heading: "Student guidance", bullets: ["Check official college notices for current updates.", "Contact the department for course-specific requirements.", "Use only verified materials shared by authorised faculty."] },
  ];

  return (
    <DepartmentShell>
      <DepartmentHero
        eyebrow={department.category}
        title={title}
        description={intro}
        crumbs={[
          { label: department.shortName, to: `/departments/${department.slug}` },
          { label: page.label },
        ]}
      />
      <main className="yd-dept-content">
        <div className="yd-dept-wrap">
          <Link to={`/departments/${department.slug}`} className="yd-dept-back"><ArrowLeft size={16} /> Back to {department.shortName}</Link>
          <div className="yd-dept-layout">
            <motion.article className="yd-dept-copy" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
              <div className="yd-dept-kicker">{department.shortName}</div>
              <h2>{content?.title || page.label}</h2>
              <p className="yd-dept-lead">{intro}</p>
              {sections.map((section) => (
                <section key={section.heading}>
                  <h3>{section.heading}</h3>
                  {section.body && <p>{section.body}</p>}
                  {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                </section>
              ))}
              {pageSlug === "faculty" && <FacultySection department={department} />}
              {pageSlug === "about" && <HODMessage department={department} />}
              {pageSlug === "about" && department.pages.some((item) => item.slug === "laboratory") && <Link className="yd-lab-shortcut" to={`/facilities/laboratories/${labFacilityMap[department.slug]?.slug || "biology-lab"}`}><div className="yd-lab-shortcut-main"><span className="yd-lab-shortcut-icon"><Microscope size={25}/></span><div><strong>Visit the Laboratory</strong><span>Open the lab page for practical learning areas and safety guidelines.</span></div></div><ArrowRight size={21}/></Link>}
              <div className="yd-dept-callout">
                <Lightbulb size={21} />
                <div><strong>For the latest official information</strong><p>Confirm current syllabus, notices, faculty details and schedules with the college or the relevant department. This starter content should be updated with verified institutional information before publishing.</p></div>
              </div>
            </motion.article>
            <aside className="yd-dept-sidebar">
              <h3>{department.shortName} sections</h3>
              {department.pages.map((item) => (
                <Link className={`yd-dept-side-link ${item.slug === pageSlug ? "active" : ""}`} to={getDepartmentPageHref(department, item)} key={item.slug}>
                  <span>{item.label}</span><ChevronRight size={15} />
                </Link>
              ))}
              <div style={{ marginTop: 20 }}>
                <Link to="/departments" className="yd-dept-button"><ArrowLeft size={15} /> All departments</Link>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </DepartmentShell>
  );
}

export function DepartmentLabFacility() {
  const location = useLocation();
  const labSlug = location.pathname.split("/").filter(Boolean).pop();
  const allLabs = [
    { slug: "physics-lab", title: "Physics Laboratory", description: "Practical learning in mechanics, measurements, electricity, magnetism and optics.", bullets: ["Mechanics and measurement experiments", "Electricity and magnetism practicals", "Optics and wave-related experiments", "Observation, calculations and practical records"] },
    { slug: "chemistry-lab", title: "Chemistry Laboratory", description: "Supervised chemical experiments, analytical methods and safe laboratory practice.", bullets: ["Basic laboratory techniques", "Qualitative and quantitative analysis", "Chemical reactions and solutions", "Safe reagent handling and result recording"] },
    { slug: "computer-lab", title: "Computer Laboratory", description: "Computer systems, programming practice and digital learning activities.", bullets: ["Computer operation and file management", "Programming and algorithm exercises where applicable", "Productivity and digital learning tools", "Internet research and responsible technology use"] },
    { slug: "biology-lab", title: "Biology Laboratory", description: "Plant and animal biology practical work, specimens, models and supervised observation.", bullets: ["Plant and animal specimen observation", "Microscope-based activities where available", "Biological structures and labelled diagrams", "Practical records and responsible specimen handling"] },
    { slug: "geography-lab", title: "Geography Practical Lab", description: "Map interpretation, spatial exercises and geographic data practice.", bullets: ["Map reading, scale and symbols", "Graphical presentation of geographic data", "Spatial interpretation and practical exercises", "Field observation and report writing where scheduled"] },
  ];
  const current = allLabs.find((item) => item.slug === labSlug);
  if (!current) return <DepartmentNotFound />;
  return <DepartmentShell><section className="yd-facility-hero"><div className="yd-dept-wrap"><div className="yd-dept-breadcrumb"><Link to="/">Home</Link><ChevronRight size={13}/><Link to="/facilities">Facilities</Link><ChevronRight size={13}/><span>{current.title}</span></div><div className="yd-dept-eyebrow"><Microscope size={15}/> Facilities & practical learning</div><h1>{current.title}</h1><p>{current.description}</p></div></section><main><div className="yd-dept-wrap yd-facility-panel"><section className="yd-facility-panel-card"><div className="yd-dept-kicker">Practical learning</div><h2>Learning through practice</h2><p>{current.description} Practical work should be carried out under the guidance of the relevant faculty and in line with the current course syllabus and college safety rules.</p><ul>{current.bullets.map((item) => <li key={item}>{item}</li>)}</ul><div className="yd-dept-callout"><Lightbulb size={20}/><div><strong>Before your practical session</strong><p>Confirm the timetable, available equipment and required record book with your department. Follow the instructor's safety instructions at all times.</p></div></div></section><aside className="yd-facility-panel-card"><div className="yd-dept-kicker">Explore facilities</div><h2>Other laboratories</h2><div className="yd-facility-quicklinks">{allLabs.filter((item) => item.slug !== labSlug).map((item) => <Link className="yd-facility-quicklink" to={`/facilities/${item.slug}`} key={item.slug}><span>{item.title}</span><ArrowRight size={16}/></Link>)}</div><div style={{ marginTop: 20 }}><Link className="yd-dept-button" to="/facilities"><ArrowLeft size={15}/> All facilities</Link></div></aside></div></main></DepartmentShell>;
}

export function DepartmentNotFound() {
  return (
    <DepartmentShell>
      <main className="yd-dept-content">
        <div className="yd-dept-wrap">
          <div className="yd-dept-empty">
            <div className="yd-dept-card-icon" style={{ margin: "0 auto 18px" }}><FileText size={23} /></div>
            <h2>Department page not found</h2>
            <p>The department or section you requested does not exist. Choose a department from the list to continue.</p>
            <Link to="/departments" className="yd-dept-button">Browse departments <ArrowRight size={16} /></Link>
          </div>
        </div>
      </main>
    </DepartmentShell>
  );
}
