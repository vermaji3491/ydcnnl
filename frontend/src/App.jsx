
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { lazy, Suspense, useLayoutEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const VisionMission = lazy(() => import("./pages/VisionMission"));
const AboutSociety = lazy(() => import("./pages/AboutSociety"));
const Approval = lazy(() => import("./pages/approval"));
const Governingbody = lazy(() => import("./pages/Governingbody"));
const Affiliation = lazy(() => import("./pages/Affiliation"));
const Advisoryboard = lazy(() => import("./pages/Advisoryboard"));
const Founderdirector = lazy(() => import("./pages/Founderdirector"));
const Ceo = lazy(() => import("./pages/Ceo"));
const Chairman = lazy(() => import("./pages/Chairman"));
const Director = lazy(() => import("./pages/Director"));
const Principal = lazy(() => import("./pages/Principal"));
const Registrar = lazy(() => import("./pages/Registrar"));
const Courses = lazy(() => import("./pages/Courses"));
const Facilities = lazy(() => import("./pages/Facilities"));
const CompetitiveExam = lazy(() => import("./pages/CompetitiveExam"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Contact = lazy(() => import("./pages/Contact"));
const Campuses = lazy(() => import("./pages/Campuses"));
const OnlineRegistration = lazy(() => import("./pages/OnlineRegistration"));
const AdmissionForm = lazy(() => import("./pages/AdmissionForm"));
const GeneralInstruction = lazy(() => import("./pages/GeneralInstruction"));
const FeesStructure = lazy(() => import("./pages/FeesStructure"));
const RulesRegulations = lazy(() => import("./pages/RulesRegulations"));
const AdmissionCriteria = lazy(() => import("./pages/AdmissionCriteria"));
const AntiRaggingCell = lazy(() => import("./pages/AntiRaggingCell"));
const Transportation = lazy(() => import("./pages/Transportation"));
const ICT = lazy(() => import("./pages/ICT"));
const TrainingPlacement = lazy(() => import("./pages/TrainingPlacement"));
const OnlineAdmission = lazy(() => import("./pages/OnlineAdmission"));
const SportsComplex = lazy(() => import("./pages/SportsComplex"));
const WiFiCampus = lazy(() => import("./pages/WiFiCampus"));
const ConferenceWorkshop = lazy(() => import("./pages/ConferenceWorkshop"));
const PhysicsLab = lazy(() => import("./pages/PhysicsLab"));
const ChemistryLab = lazy(() => import("./pages/ChemistryLab"));
const ComputerLab = lazy(() => import("./pages/ComputerLab"));
const BiologyLab = lazy(() => import("./pages/BiologyLab"));
const GeographyLab = lazy(() => import("./pages/GeographyLab"));
const Library = lazy(() => import("./pages/Library"));
const NSS = lazy(() => import("./pages/NSS"));
const Achievement = lazy(() => import("./pages/Achievement"));
const Achievementsports = lazy(() => import("./pages/AchievementsSports"));
const IITJAM = lazy(() => import("./pages/IITJAM"));
const NETGATE = lazy(() => import("./pages/NETGATE"));
const UniversityPosition = lazy(() => import("./pages/UniversityPosition"));
const CulturalEventsAchievement = lazy(() => import("./pages/CulturalEventsAchievement"));
const AdminLogin = lazy(() => import("./admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./admin/AdminDashboard"));
const NoticeManagement = lazy(() => import("./pages/admin/NoticeManagement"));
const FeeManagement = lazy(() => import("./pages/admin/FeeManagement"));
const AchievementManagement = lazy(() => import("./pages/admin/AchievementManagement"));
const GalleryManagement = lazy(() => import("./pages/admin/GalleryManagement"));
const TrainingPlacementManagement = lazy(() => import("./pages/admin/TrainingPlacementManagement"));
const NSSManagement = lazy(() => import("./pages/admin/NSSManagement"));
const Recruitment = lazy(() => import("./pages/Recruitment"));
const Events = lazy(() => import("./pages/Events"));
const DepartmentIndex = lazy(() =>
  import("./pages/DepartmentPage").then((module) => ({ default: module.DepartmentIndex }))
);
const DepartmentHome = lazy(() =>
  import("./pages/DepartmentPage").then((module) => ({ default: module.DepartmentHome }))
);
const DepartmentSubpage = lazy(() =>
  import("./pages/DepartmentPage").then((module) => ({ default: module.DepartmentSubpage }))
);
const DepartmentLabFacility = lazy(() =>
  import("./pages/DepartmentPage").then((module) => ({ default: module.DepartmentLabFacility }))
);

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}


export default function App() {
  const { pathname } = useLocation();
  const isAdminLoginPage = pathname === "/admin";

  return (
    <div className="min-h-screen bg-slate-50">
      <ScrollToTop />
      <Navbar />
      <main>
        <Suspense fallback={<div className="container-wide py-16 text-center text-slate-600" role="status">Loading page...</div>}>
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route
            path="/about/administration"
            element={<Navigate to="/about/administration/governing-body" replace />}
          />
          <Route path="/admission/online-registration" element={<OnlineAdmission />}/>
          <Route path="/about/vision-mission"element={<VisionMission />}/>
          <Route path="/about/society" element={<AboutSociety />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/facilities/competitive-exam" element={<CompetitiveExam />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about/approval" element={<Approval />} />
          <Route path="/about/affiliation" element={<Affiliation />} />
          <Route path="/about/administration/governing-body" element={<Governingbody />} />
          <Route path="/about/administration/advisory-board" element={<Advisoryboard />} />
          <Route path="/about/administration/founder-director" element={<Founderdirector />} />
          <Route path="/about/administration/ceo" element={<Ceo />} />
          <Route path="/about/administration/chairman" element={<Chairman />} />
          <Route path="/about/administration/director" element={<Director />} />
          <Route path="/about/administration/principal" element={<Principal />} />
          <Route path="/about/administration/registrar" element={<Registrar />} />
          <Route path="/yaduvanshi-campus" element={<Campuses />} />  
          <Route path="/admission/general-instruction" element={<GeneralInstruction />} />
          <Route path="/admission/admission-form" element={<AdmissionForm />} />
          <Route path="/admission/fees-structure" element={<FeesStructure />} />
          <Route path="/admission/rules-regulations" element={<RulesRegulations />} />
          <Route path="/admission/admission-criteria" element={<AdmissionCriteria />} />
          <Route path="/admission/anti-ragging-cell" element={<AntiRaggingCell />} />
          <Route path="/facilities/transportation" element={<Transportation />} />
          <Route path="/facilities/ict" element={<ICT />} />
          <Route path="/admission/online-admission" element={<OnlineRegistration />} />
          <Route path="/training-placement" element={<TrainingPlacement />} />
          <Route path="/facilities/sports-complex" element={<SportsComplex />} />
          <Route path="/facilities/wifi" element={<WiFiCampus />} />
          <Route path="/facilities/conference-workshop" element={<ConferenceWorkshop />} />
          <Route path="/facilities/laboratories/physics-lab" element={<PhysicsLab />} />
          <Route path="/facilities/laboratories/chemistry-lab" element={<ChemistryLab />} />
          <Route path="/facilities/laboratories/biology-lab" element={<BiologyLab />} />
          <Route path="/facilities/laboratories/geography-lab" element={<GeographyLab />} />
          <Route path="/facilities/laboratories/computer-lab" element={<ComputerLab />} />
          <Route path="/facilities/library" element={<Library />} />
          <Route path="/facilities/nss" element={<NSS />} />
          <Route path="/achievement" element={<Achievement />} />
          <Route path="/achievement/sports" element={<Achievementsports />} />
          <Route path="/achievement/iit-jam" element={<IITJAM />} />
          <Route path="/achievement/netgate" element={<NETGATE />} />
          <Route path="/achievement/university-position" element={<UniversityPosition />} />
          <Route path="/achievement/cultural-events" element={<CulturalEventsAchievement />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/notices" element={<NoticeManagement />} />
          <Route path="/admin/fees-structure" element={<FeeManagement />} />
          <Route path="/admin/achievements" element={<AchievementManagement />} />
          <Route path="/admin/achievements/:category" element={<AchievementManagement />} />
          <Route path="/admin/gallery" element={<GalleryManagement />} />
          <Route path="/admin/training-placement" element={<TrainingPlacementManagement />} />
          <Route path="/admin/nss" element={<NSSManagement />} />
          <Route path="/recruitment" element={<Recruitment />} /> 
          <Route path="/events" element={<Events />} />
          <Route path="/departments" element={<DepartmentIndex />} />
          <Route path="/departments/:departmentSlug" element={<DepartmentHome />} />
          <Route path="/departments/:departmentSlug/:pageSlug" element={<DepartmentSubpage />} />
          <Route path="/facilities/physics-lab" element={<DepartmentLabFacility />} />
          <Route path="/facilities/chemistry-lab" element={<DepartmentLabFacility />} />
          <Route path="/facilities/biology-lab" element={<DepartmentLabFacility />} />
          <Route path="/facilities/computer-lab" element={<DepartmentLabFacility />} />
          <Route path="/facilities/geography-lab" element={<DepartmentLabFacility />} />

          <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      {!isAdminLoginPage && <Footer />}
    </div>
  );
}