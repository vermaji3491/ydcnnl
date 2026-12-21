import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { departments } from "../data/departments";

// ======================================================
// OTHER NAVIGATION DATA
// ======================================================

const administrationItems = [
  ["Governing Body", "/about/administration/governing-body"],
  ["Advisory Board", "/about/administration/advisory-board"],
  ["Founder Director", "/about/administration/founder-director"],
  ["CEO", "/about/administration/ceo"],
  ["Chairman", "/about/administration/chairman"],
  ["Registrar", "/about/administration/registrar"],
  ["Director", "/about/administration/director"],
  ["Principal", "/about/administration/principal"],
];

const admissionItems = [
  ["Online Registration", "/admission/online-registration"],
  ["Admission Form (PDF)", "/admission/admission-form"],
  ["Online Admission", "/admission/online-admission"],
  ["General Instructions", "/admission/general-instruction"],
  ["Admission Criteria", "/admission/admission-criteria"],
  ["Fees Structure", "/admission/fees-structure"],
  ["Rules and Regulations", "/admission/rules-regulations"],
  ["Anti Ragging Cell", "/admission/anti-ragging-cell"],
];

const achievementItems = [
  ["University Position", "/achievement/university-position"],
  ["IIT JAM", "/achievement/iit-jam"],
  ["Sports", "/achievement/sports"],
  ["Cultural Events", "/achievement/cultural-events"],
  ["NET / GATE", "/achievement/netgate"],
];

const facilityItems = [
  ["ICT Facilities", "/facilities/ict"],
  ["Library", "/facilities/library"],
  ["Sports Complex", "/facilities/sports-complex"],
  ["Transportation", "/facilities/transportation"],
  ["NSS", "/facilities/nss"],
  ["Wi-Fi Enabled Campus", "/facilities/wifi"],
  ["Conference & Workshop", "/facilities/conference-workshop"],
  ["Competitive Exam Preparation", "/facilities/competitive-exam"],
];

const laboratoryItems = [
  ["Physics Laboratory", "/facilities/laboratories/physics-lab"],
  ["Chemistry Laboratory", "/facilities/laboratories/chemistry-lab"],
  ["Biology Laboratory", "/facilities/laboratories/biology-lab"],
  ["Computer Laboratory", "/facilities/laboratories/computer-lab"],
  ["Geography Laboratory", "/facilities/laboratories/geography-lab"],
];

// ======================================================
// REUSABLE LINKS
// ======================================================

function SimpleLinks({ items, onNavigate, className = "dropdown-link" }) {
  return items.map(([label, path]) => (
    <NavLink
      key={path}
      to={path}
      onClick={onNavigate}
      className={className}
    >
      {label}
    </NavLink>
  ));
}

const departmentLabRoutes = {
  physics: "/facilities/laboratories/physics-lab",
  chemistry: "/facilities/laboratories/chemistry-lab",
  "life-sciences": "/facilities/laboratories/biology-lab",
  geography: "/facilities/laboratories/geography-lab",
  "computer-science": "/facilities/laboratories/computer-lab",
};

function departmentPageHref(department, page) {
  if (page.slug === "laboratory" && departmentLabRoutes[department.slug]) {
    return departmentLabRoutes[department.slug];
  }

  return `/departments/${department.slug}/${page.slug}`;
}

function DesktopDepartments() {
  const location = useLocation();
  const menuRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [activeDepartment, setActiveDepartment] = useState(null);

  useEffect(() => {
    setOpen(false);
    setActiveDepartment(null);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;

    const closeOnOutsideClick = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setOpen(false);
        setActiveDepartment(null);
      }
    };

    document.addEventListener("click", closeOnOutsideClick);
    return () =>
      document.removeEventListener("click", closeOnOutsideClick);
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className="desktop-nav-button"
      >
        Departments <ChevronDown size={15} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="department-menu"
          >
            <NavLink
              to="/departments"
              onClick={() => setOpen(false)}
              className="dropdown-link"
            >
              View all departments
            </NavLink>
            {departments.map((department) => (
              <div
                key={department.slug}
                className="department-menu-item"
                onMouseEnter={() => setActiveDepartment(department.slug)}
              >
                <button
                  type="button"
                  aria-expanded={activeDepartment === department.slug}
                  onClick={() =>
                    setActiveDepartment((current) =>
                      current === department.slug ? null : department.slug
                    )
                  }
                  className="department-menu-button"
                >
                  <span>{department.name}</span>
                  <ChevronRight size={15} />
                </button>
                <AnimatePresence>
                  {activeDepartment === department.slug && (
                    <motion.div
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{ duration: 0.15 }}
                      className="department-submenu"
                    >
                      <NavLink
                        to={`/departments/${department.slug}`}
                        onClick={() => setOpen(false)}
                        className="department-submenu-heading"
                      >
                        {department.name}
                      </NavLink>
                      {department.pages.map((page) => (
                        <NavLink
                          key={page.slug}
                          to={departmentPageHref(department, page)}
                          onClick={() => {
                            setOpen(false);
                            setActiveDepartment(null);
                          }}
                          className="dropdown-link"
                        >
                          {page.label}
                        </NavLink>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ======================================================
// MOBILE DEPARTMENT DROPDOWN
// Departments -> Department name -> Submenu
// ======================================================

function MobileDepartments({ onNavigate }) {
  const [open, setOpen] = useState(false);
  const [activeDepartment, setActiveDepartment] = useState(null);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    setActiveDepartment(null);
  }, [location.pathname]);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        aria-expanded={open}
        className="mobile-nav-button"
      >
        <span>Departments</span>
        <ChevronDown
          size={18}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="mobile-department-list">
          <NavLink
            to="/departments"
            onClick={onNavigate}
            className="mobile-sub-link font-semibold"
          >
            View all departments
          </NavLink>
          {departments.map((department) => {
            const isActive = activeDepartment === department.slug;

            return (
              <div key={department.slug}>
                <button
                  type="button"
                  onClick={() =>
                    setActiveDepartment((current) =>
                      current === department.slug ? null : department.slug
                    )
                  }
                  aria-expanded={isActive}
                  className="mobile-department-button"
                >
                  <span>{department.name}</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      isActive ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isActive && (
                  <div className="mobile-department-submenu">
                    <NavLink
                      to={`/departments/${department.slug}`}
                      onClick={onNavigate}
                      className="mobile-sub-link font-semibold"
                    >
                      Department overview
                    </NavLink>
                    {department.pages.map((page) => (
                      <NavLink
                        key={page.slug}
                        to={departmentPageHref(department, page)}
                        onClick={onNavigate}
                        className="mobile-sub-link"
                      >
                        {page.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ======================================================
// MAIN NAVBAR
// ======================================================

export default function Navbar() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const isAdministrationPage = location.pathname.startsWith("/about/administration");

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [aboutOpen, setAboutOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [admissionOpen, setAdmissionOpen] = useState(false);
  const [achievementOpen, setAchievementOpen] = useState(false);
  const [facilitiesOpen, setFacilitiesOpen] = useState(false);
  const [labsOpen, setLabsOpen] = useState(false);

  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileAdminOpen, setMobileAdminOpen] = useState(false);
  const [mobileAdmissionOpen, setMobileAdmissionOpen] = useState(false);
  const [mobileAchievementOpen, setMobileAchievementOpen] = useState(false);
  const [mobileFacilitiesOpen, setMobileFacilitiesOpen] = useState(false);
  const [mobileLabsOpen, setMobileLabsOpen] = useState(false);

  useEffect(() => {
    
    const handleScroll = () => setScrolled(window.scrollY > 50);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setAboutOpen(isAdministrationPage);
    setAdminOpen(isAdministrationPage);
    setAdmissionOpen(false);
    setAchievementOpen(false);
    setFacilitiesOpen(false);
    setLabsOpen(false);
    setMobileAboutOpen(isAdministrationPage);
    setMobileAdminOpen(isAdministrationPage);
    setMobileAdmissionOpen(false);
    setMobileAchievementOpen(false);
    setMobileFacilitiesOpen(false);
    setMobileLabsOpen(false);
  }, [isAdministrationPage, location.pathname]);

  const transparent = isHomePage && !scrolled;

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileAboutOpen(false);
    setMobileAdminOpen(false);
    setMobileAdmissionOpen(false);
    setMobileAchievementOpen(false);
    setMobileFacilitiesOpen(false);
    setMobileLabsOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `desktop-nav-link ${
      transparent ? "desktop-nav-link-transparent" : ""
    } ${isActive ? "desktop-nav-link-active" : ""}`;

  const toggleClass = "mobile-nav-button";

  return (
    <>
      <header
        className={`college-navbar ${
          isHomePage ? "college-navbar-home" : "college-navbar-inner"
        } ${
          transparent
            ? "college-navbar-transparent"
            : "college-navbar-solid"
        }`}
      >
        <div className="college-navbar-container">
          {/* LOGO */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="college-logo"
            aria-label="Yaduvanshi Degree College Home"
          >
            <img
              src="/images/yaduvanshilogo.avif"
              alt="Yaduvanshi Degree College"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="desktop-navigation">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>

            {/* ABOUT US */}
            <div
              className="nav-dropdown"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => {
                setAboutOpen(false);
                setAdminOpen(false);
              }}
            >
              <div className="desktop-nav-group">
                <NavLink to="/about" className={navLinkClass}>
                  About Us
                </NavLink>
                <button
                  type="button"
                  className="desktop-nav-button desktop-nav-dropdown-toggle"
                  aria-label="Toggle About Us menu"
                  aria-expanded={aboutOpen}
                  onClick={() => setAboutOpen((v) => !v)}
                >
                  <ChevronDown size={15} />
                </button>
              </div>

              {aboutOpen && (
                <div className="standard-dropdown standard-dropdown-with-submenu">
                  <SimpleLinks
                    items={[
                      ["About Institute", "/about"],
                      ["Vision & Mission", "/about/vision-mission"],
                      ["About Society", "/about/society"],
                      ["Approval", "/about/approval"],
                      ["Affiliation", "/about/affiliation"],
                    ]}
                  />

                  <div className="nested-menu-parent">
                    <div className="nested-menu-control">
                      <NavLink to="/about/administration" className="nested-menu-link">
                        Administration
                      </NavLink>
                      <button
                        type="button"
                        className="nested-menu-toggle"
                        aria-label="Toggle Administration menu"
                        aria-expanded={adminOpen}
                        onClick={() => setAdminOpen((v) => !v)}
                      >
                        <ChevronRight size={15} />
                      </button>
                    </div>

                    {adminOpen && (
                      <div className="standard-dropdown nested-dropdown">
                        <SimpleLinks items={administrationItems} />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* ADMISSION */}
            <div
              className="nav-dropdown"
              onMouseEnter={() => setAdmissionOpen(true)}
              onMouseLeave={() => setAdmissionOpen(false)}
            >
              <button
                type="button"
                className="desktop-nav-button"
                aria-expanded={admissionOpen}
                onClick={() => setAdmissionOpen((v) => !v)}
              >
                Admission <ChevronDown size={15} />
              </button>

              {admissionOpen && (
                <div className="standard-dropdown">
                  <SimpleLinks items={admissionItems} />
                </div>
              )}
            </div>

            <NavLink to="/courses" className={navLinkClass}>
              Programs
            </NavLink>

            <DesktopDepartments />

            {/* ACHIEVEMENT */}
            <div
              className="nav-dropdown"
              onMouseEnter={() => setAchievementOpen(true)}
              onMouseLeave={() => setAchievementOpen(false)}
            >
              <button
                type="button"
                className="desktop-nav-button"
                aria-expanded={achievementOpen}
                onClick={() => setAchievementOpen((v) => !v)}
              >
                Achievement <ChevronDown size={15} />
              </button>

              {achievementOpen && (
                <div className="standard-dropdown">
                  <SimpleLinks items={achievementItems} />
                </div>
              )}
            </div>

            {/* FACILITIES */}
            <div
              className="nav-dropdown"
              onMouseEnter={() => setFacilitiesOpen(true)}
              onMouseLeave={() => {
                setFacilitiesOpen(false);
                setLabsOpen(false);
              }}
            >
              <button
                type="button"
                className="desktop-nav-button"
                aria-expanded={facilitiesOpen}
                onClick={() => setFacilitiesOpen((v) => !v)}
              >
                Facilities <ChevronDown size={15} />
              </button>

              {facilitiesOpen && (
                <div className="standard-dropdown standard-dropdown-with-submenu">
                  <NavLink
                    to="/facilities"
                    end
                    className="dropdown-link"
                  >
                    All Facilities
                  </NavLink>
                  <a
                    href="https://examsaarthi.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dropdown-link"
                  >
                    Previous Year Question Papers
                  </a>

                  <div className="nested-menu-parent">
                    <button
                      type="button"
                      className="nested-menu-button"
                      aria-expanded={labsOpen}
                      onClick={() => setLabsOpen((value) => !value)}
                    >
                      Laboratories <ChevronRight size={15} />
                    </button>

                    {labsOpen && (
                      <div className="standard-dropdown nested-dropdown">
                        <SimpleLinks items={laboratoryItems} />
                      </div>
                    )}
                  </div>

                  <SimpleLinks items={facilityItems} />
                </div>
              )}
            </div>

            <NavLink to="/events" className={navLinkClass}>
              Events
            </NavLink>

            <NavLink to="/gallery" className={navLinkClass}>
              Gallery
            </NavLink>

            <NavLink to="/training-placement" className={navLinkClass}>
              Training & Placement
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>

            <NavLink to="/yaduvanshi-campus" className={navLinkClass}>
              Yaduvanshi Campus
            </NavLink>
          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className={`mobile-menu-trigger ${
              transparent ? "mobile-menu-trigger-light" : ""
            }`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mobile-navigation-wrapper"
            >
              <nav className="mobile-navigation">
                <NavLink
                  to="/"
                  onClick={closeMobileMenu}
                  className="mobile-nav-link"
                >
                  Home
                </NavLink>

                {/* ABOUT */}
                <div className="mobile-nav-row">
                  <NavLink
                    to="/about"
                    onClick={closeMobileMenu}
                    className="mobile-nav-link"
                  >
                    About Us
                  </NavLink>
                  <button
                    type="button"
                    className="mobile-nav-row-toggle"
                    onClick={() => setMobileAboutOpen((v) => !v)}
                    aria-label="Toggle About Us menu"
                    aria-expanded={mobileAboutOpen}
                  >
                    <ChevronDown
                      size={18}
                      className={mobileAboutOpen ? "rotate-180" : ""}
                    />
                  </button>
                </div>

                {mobileAboutOpen && (
                  <div className="mobile-submenu">
                    <SimpleLinks
                      items={[
                        ["About Institute", "/about"],
                        ["Vision & Mission", "/about/vision-mission"],
                        ["About Society", "/about/society"],
                        ["Approval", "/about/approval"],
                        ["Affiliation", "/about/affiliation"],
                      ]}
                      onNavigate={closeMobileMenu}
                      className="mobile-sub-link"
                    />

                    <div className="mobile-nav-row mobile-nav-row-nested">
                      <NavLink
                        to="/about/administration"
                        onClick={closeMobileMenu}
                        className="mobile-sub-link mobile-admin-link"
                      >
                        Administration
                      </NavLink>
                      <button
                        type="button"
                        className="mobile-nav-row-toggle mobile-admin-toggle"
                        onClick={() => setMobileAdminOpen((v) => !v)}
                        aria-label="Toggle Administration menu"
                        aria-expanded={mobileAdminOpen}
                      >
                        <ChevronDown
                          size={16}
                          className={mobileAdminOpen ? "rotate-180" : ""}
                        />
                      </button>
                    </div>

                    {mobileAdminOpen && (
                      <div className="mobile-submenu">
                        <SimpleLinks
                          items={administrationItems}
                          onNavigate={closeMobileMenu}
                          className="mobile-sub-link"
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* ADMISSION */}
                <button
                  type="button"
                  className={toggleClass}
                  onClick={() => setMobileAdmissionOpen((v) => !v)}
                  aria-expanded={mobileAdmissionOpen}
                >
                  Admission
                  <ChevronDown
                    size={18}
                    className={mobileAdmissionOpen ? "rotate-180" : ""}
                  />
                </button>

                {mobileAdmissionOpen && (
                  <div className="mobile-submenu">
                    <SimpleLinks
                      items={admissionItems}
                      onNavigate={closeMobileMenu}
                      className="mobile-sub-link"
                    />
                  </div>
                )}

                <NavLink
                  to="/courses"
                  onClick={closeMobileMenu}
                  className="mobile-nav-link"
                >
                  Programs
                </NavLink>

                {/* DEPARTMENTS WITH INDIVIDUAL SUBMENUS */}
                <MobileDepartments onNavigate={closeMobileMenu} />

                {/* ACHIEVEMENTS */}
                <button
                  type="button"
                  className={toggleClass}
                  onClick={() => setMobileAchievementOpen((v) => !v)}
                  aria-expanded={mobileAchievementOpen}
                >
                  Achievement
                  <ChevronDown
                    size={18}
                    className={mobileAchievementOpen ? "rotate-180" : ""}
                  />
                </button>

                {mobileAchievementOpen && (
                  <div className="mobile-submenu">
                    <SimpleLinks
                      items={achievementItems}
                      onNavigate={closeMobileMenu}
                      className="mobile-sub-link"
                    />
                  </div>
                )}

                {/* FACILITIES */}
                <button
                  type="button"
                  className={toggleClass}
                  onClick={() => setMobileFacilitiesOpen((value) => !value)}
                  aria-expanded={mobileFacilitiesOpen}
                >
                  Facilities
                  <ChevronDown
                    size={18}
                    className={mobileFacilitiesOpen ? "rotate-180" : ""}
                  />
                </button>

                {mobileFacilitiesOpen && (
                  <div className="mobile-submenu">
                    
                    <a
                      href="https://examsaarthi.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mobile-sub-link"
                    >
                      Previous Year Question Papers
                    </a>
                    <button
                      type="button"
                      className={toggleClass}
                      onClick={() => setMobileLabsOpen((value) => !value)}
                      aria-expanded={mobileLabsOpen}
                    >
                      Laboratories
                      <ChevronDown
                        size={16}
                        className={mobileLabsOpen ? "rotate-180" : ""}
                      />
                    </button>
                    {mobileLabsOpen && (
                      <div className="mobile-submenu">
                        <SimpleLinks
                          items={laboratoryItems}
                          onNavigate={closeMobileMenu}
                          className="mobile-sub-link"
                        />
                      </div>
                    )}
                    <SimpleLinks
                      items={facilityItems}
                      onNavigate={closeMobileMenu}
                      className="mobile-sub-link"
                    />
                  </div>
                )}

                <NavLink
                  to="/events"
                  onClick={closeMobileMenu}
                  className="mobile-nav-link"
                >
                  Events
                </NavLink>

                <NavLink
                  to="/gallery"
                  onClick={closeMobileMenu}
                  className="mobile-nav-link"
                >
                  Gallery
                </NavLink>

                <NavLink
                  to="/training-placement"
                  onClick={closeMobileMenu}
                  className="mobile-nav-link"
                >
                  Training & Placement
                </NavLink>

                <NavLink
                  to="/contact"
                  onClick={closeMobileMenu}
                  className="mobile-nav-link"
                >
                  Contact
                </NavLink>

                <NavLink
                  to="/yaduvanshi-campus"
                  onClick={closeMobileMenu}
                  className="mobile-nav-link"
                >
                  Yaduvanshi Campus
                </NavLink>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* NAVBAR STYLES */}
      <style>{`
        .college-navbar {
          position: relative;
          z-index: 1000;
          width: 100%;
          transition: background 0.25s ease, box-shadow 0.25s ease;
        }

        .college-navbar-home {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
        }

        .college-navbar-inner {
          position: sticky;
          top: 0;
        }

        .college-navbar-transparent {
          background: transparent;
          border-bottom: 1px solid transparent;
          box-shadow: none;
        }

        .college-navbar-solid {
          background: #fff;
          border-bottom: 1px solid #e2e8f0;
          box-shadow: 0 3px 18px rgba(15, 23, 42, 0.07);
        }

        .college-navbar-container {
          width: 100%;
          max-width: 1600px;
          min-height: 80px;
          margin: 0 auto;
          padding: 0 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .college-logo {
          display: flex;
          flex-shrink: 0;
          align-items: center;
        }

        .college-logo img {
          display: block;
          width: auto;
          height: 58px;
          max-width: 190px;
          object-fit: contain;
        }

        .desktop-navigation {
          display: none;
          align-items: center;
          gap: 17px;
        }

        .desktop-nav-group {
          display: flex;
          align-items: center;
        }

        .desktop-nav-dropdown-toggle {
          padding-left: 4px;
          padding-right: 0;
        }

        .desktop-nav-link,
        .desktop-nav-button {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          padding: 30px 0;
          border: 0;
          background: transparent;
          color: #475569;
          font-size: 13px;
          font-weight: 700;
          white-space: nowrap;
          text-decoration: none;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .desktop-nav-link:hover,
        .desktop-nav-button:hover {
          color: #E58A00;
        }

        .desktop-nav-link-transparent,
        .college-navbar-transparent .desktop-nav-button {
          color: #fff;
        }

        .desktop-nav-link-transparent:hover,
        .college-navbar-transparent .desktop-nav-button:hover {
          color: #FFB13B;
        }

        .desktop-nav-link-active::after {
          position: absolute;
          right: 0;
          bottom: 21px;
          left: 0;
          height: 2px;
          background: #E58A00;
          content: "";
        }

        .nav-dropdown,
        .nested-menu-parent,
        .department-menu-item {
          position: relative;
        }

        .standard-dropdown,
        .department-menu,
        .department-submenu {
          position: absolute;
          z-index: 1100;
          min-width: 240px;
          max-height: 70vh;
          overflow-y: auto;
          padding: 8px;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          background: #fff;
          box-shadow: 0 15px 40px rgba(15, 23, 42, 0.15);
        }

        .standard-dropdown {
          top: 100%;
          left: 0;
        }

        .standard-dropdown-with-submenu {
          overflow: visible;
        }

        .nested-dropdown {
          top: 0;
          left: 100%;
          margin-left: 0;
        }

        .dropdown-link {
          display: block;
          padding: 10px 12px;
          border-radius: 7px;
          color: #334155;
          font-size: 13px;
          font-weight: 500;
          line-height: 1.45;
          text-decoration: none;
          transition: background 0.18s ease, color 0.18s ease;
        }

        .dropdown-link:hover,
        .dropdown-link.active {
          background: #fff7ed;
          color: #0A2342;
        }

        .nested-menu-control {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .nested-menu-link {
          display: block;
          flex: 1;
          padding: 10px 12px;
          border-radius: 7px;
          color: #334155;
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
        }

        .nested-menu-toggle {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 10px 12px;
          border: 0;
          border-radius: 7px;
          background: #fff;
          color: #334155;
          cursor: pointer;
        }

        .nested-menu-button,
        .department-menu-button {
          display: flex;
          width: 100%;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 10px 12px;
          border: 0;
          border-radius: 7px;
          background: #fff;
          color: #334155;
          font-size: 13px;
          font-weight: 500;
          text-align: left;
          cursor: pointer;
        }

        .nested-menu-link:hover,
        .nested-menu-toggle:hover,
        .nested-menu-button:hover,
        .department-menu-button:hover {
          background: #fff7ed;
          color: #0A2342;
        }

        .department-menu {
          top: 100%;
          left: 0;
          width: 270px;
          overflow: visible;
        }

        .department-group-heading {
          margin: 8px 12px 3px;
          color: #a85c00;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .department-menu-item {
          width: 100%;
        }

        .department-submenu {
          top: -8px;
          left: calc(100% + 5px);
          width: 260px;
        }

        .department-submenu-heading {
          display: block;
          padding: 10px 12px;
          border-bottom: 1px solid #e2e8f0;
          color: #0A2342;
          font-size: 14px;
          font-weight: 800;
          text-decoration: none;
        }

        .mobile-menu-trigger {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 8px;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: #0A2342;
          cursor: pointer;
        }

        .mobile-menu-trigger-light {
          color: #fff;
        }

        .mobile-navigation-wrapper {
          overflow: hidden;
          border-top: 1px solid #e2e8f0;
          background: #fff;
        }

        .mobile-navigation {
          max-height: 80vh;
          overflow-y: auto;
          padding: 10px 20px 20px;
        }

        .mobile-nav-link {
          display: flex;
          width: 100%;
          align-items: center;
          padding: 13px 0;
          border-bottom: 1px solid #e2e8f0;
          color: #334155;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
        }

        .mobile-nav-link:hover,
        .mobile-nav-link.active {
          color: #0A2342;
        }

        .mobile-nav-row {
          display: flex;
          align-items: center;
          border-bottom: 1px solid #e2e8f0;
        }

        .mobile-nav-row .mobile-nav-link {
          flex: 1;
          width: auto;
          border-bottom: 0;
        }

        .mobile-nav-row-toggle {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 13px 8px;
          border: 0;
          background: transparent;
          color: #334155;
          cursor: pointer;
        }

        .mobile-nav-row-toggle:hover {
          color: #0A2342;
        }

        .mobile-nav-row-nested {
          margin-left: 0;
        }

        .mobile-admin-link {
          flex: 1;
          color: #64748b;
        }

        .mobile-admin-toggle {
          padding-top: 10px;
          padding-bottom: 10px;
        }

        .desktop-nav-dropdown-toggle:focus-visible,
        .nested-menu-link:focus-visible,
        .nested-menu-toggle:focus-visible,
        .mobile-nav-row-toggle:focus-visible {
          outline: 2px solid #e58a00;
          outline-offset: 2px;
        }

        .mobile-nav-button,
        .mobile-department-button {
          display: flex;
          width: 100%;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 13px 0;
          border: 0;
          border-bottom: 1px solid #e2e8f0;
          background: transparent;
          color: #334155;
          font-size: 14px;
          font-weight: 700;
          text-align: left;
          cursor: pointer;
        }

        .mobile-nav-button:hover,
        .mobile-department-button:hover {
          color: #0A2342;
        }

        .mobile-submenu,
        .mobile-department-list {
          margin-left: 12px;
          padding-left: 12px;
          border-left: 2px solid #e2e8f0;
        }

        .mobile-department-button {
          font-size: 13px;
          font-weight: 600;
        }

        .mobile-sub-link {
          display: block;
          padding: 10px 0;
          color: #64748b;
          font-size: 13px;
          line-height: 1.45;
          text-decoration: none;
        }

        .mobile-sub-link:hover,
        .mobile-sub-link.active {
          color: #0A2342;
        }

        @media (min-width: 1280px) {
          .desktop-navigation {
            display: flex;
          }

          .mobile-menu-trigger,
          .mobile-navigation-wrapper {
            display: none;
          }

          .college-navbar-container {
            gap: 16px;
          }
        }

        @media (min-width: 1280px) {
          .desktop-navigation {
            gap: 12px;
          }

          .desktop-nav-link,
          .desktop-nav-button {
            font-size: 12px;
          }
        }

        @media (max-width: 480px) {
          .college-navbar-container {
            min-height: 72px;
            padding: 0 14px;
          }

          .college-logo img {
            height: 49px;
            max-width: 165px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .college-navbar,
          .desktop-nav-link,
          .desktop-nav-button,
          .dropdown-link {
            transition: none;
          }
        }
      `}</style>
    </>
  );
}