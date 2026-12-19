// src/data/departments.js
// Shared source of truth for the Departments navbar and department pages.
// All department links follow: /departments/:departmentSlug/:pageSlug

const commonAcademicPages = [
  { label: "About Department", slug: "about", icon: "book-open" },
  { label: "Faculty Members", slug: "faculty", icon: "users" },
  { label: "Department Activities", slug: "activities", icon: "calendar-days" },
  { label: "Achievements", slug: "achievements", icon: "trophy" },
];

const sciencePages = [
  { label: "About Department", slug: "about", icon: "book-open" },
  { label: "Faculty Members", slug: "faculty", icon: "users" },
  { label: "Laboratory", slug: "laboratory", icon: "flask-conical" },
  { label: "Department Activities", slug: "activities", icon: "calendar-days" },
  { label: "Achievements", slug: "achievements", icon: "trophy" },
];

const laboratoryClosedNotice =
  " Laboratories are currently closed. Please contact the department for reopening updates.";

const staffPages = [
  { label: "Staff Directory", slug: "staff-directory", icon: "users" },
  { label: "Office Responsibilities", slug: "responsibilities", icon: "clipboard-list" },
  { label: "Contact Information", slug: "contact", icon: "phone" },
];


const facultyByDepartment = {
  physics: [
    {
      name: "Devender Yadav",
      designation: "Head of Department",
      qualification: "M.Sc., B.Ed.",
      specialization: "Microwave",
      additionalCredentials: ["CTET", "REET", "HPSC PGT Physics screening qualified"],
      experience: "7 years",
    },
  ],
  mathematics: [
    {
      name: "Jitender Yadav",
      designation: "Faculty",
      qualification: "NET JRF",
      specialization: "Pure Mathematics",
    },
    {
      name: "Shivani Yadav",
      designation: "Faculty",
      qualification: "Pure Mathematics",
      specialization: "Pure Mathematics",
    },
    {
      name: "Himanshu Panwal",
      designation: "Head of Department",
      qualification: "Mathematics",
      specialization: "Pure Mathematics",
    },
  ],
  "life-sciences": [
    {
      name: "Shivani Yadav",
      designation: "Head of Department",
      qualification: "M.Sc., B.Ed.",
      additionalCredentials: ["HTET"],
      specialization: "Life Science",
    },
    {
      name: "Ritika Yadav",
      designation: "Faculty",
      qualification: "M.Sc., B.Ed.",
      additionalCredentials: ["CTET"],
      specialization: "Botany",
    },
    {
      name: "Pooja",
      designation: "Faculty",
      qualification: "M.Sc. Zoology (Research Dissertation), B.Ed.",
      specialization: "Zoology",
    },
    {
      name: "Chanchal Saini",
      designation: "Faculty",
      qualification: "B.Sc., M.Sc., B.Ed.",
      additionalCredentials: ["CTET"],
      specialization: "Life Science",
    },
    {
      name: "Jalpa Yadav",
      designation: "Faculty",
      qualification: "M.Sc. Microbiology, B.Ed.",
      additionalCredentials: ["CSIR NET", "GATE"],
      specialization: "Life Science",
    },
  ],
  "computer-science": [
    {
      name: "Poonam",
      designation: "Faculty",
      qualification: "BCA, MCA",
      specialization: "Computer Science",
    },
    {
      name: "Deepak",
      designation: "Faculty",
      qualification: "MCA",
      specialization: "Computer Application",
    },
    {
      name: "Varun Bhardwaj",
      designation: "Faculty",
      qualification: "B.Tech (Computer Science)",
      specialization: "Computer Science",
    },
  ],
  arts: [
    {
      name: "Meena Kumari",
      designation: "Faculty",
      qualification: "M.A. in Geography",
      additionalCredentials: ["NET qualified", "H TET qualified", "CTET qualified", "HPSC Assistant Professor Mains qualified", "1-year Computer Course"],
      specialization: "Geography",
    },
    {
      name: "Sushma",
      designation: "Faculty",
      qualification: "Pursuing PhD from IGU",
      additionalCredentials: ["NET qualified", "C-TET qualified", "Hartron Computer Course (1 year)"],
    },
    {
      name: "Shivani",
      designation: "Faculty",
      qualification: "M.A. in Political Science",
      additionalCredentials: ["Basic Computer Course"],
      specialization: "Political Science",
    },
    {
      name: "Satender Kumar Tanwar",
      designation: "Faculty",
      qualification: "M.A. in History",
      additionalCredentials: ["NET qualified"],
      specialization: "History",
    },
    {
      name: "Jyoti",
      designation: "Faculty",
      qualification: "M.A. in Hindi",
      additionalCredentials: ["NET qualified for PhD"],
      specialization: "Hindi",
    },
  ],
  commerce: [
    {
      name: "Anoop Singh",
      designation: "Faculty",
      qualification: "BBA, MBA, M.Com, M.Phil. in Management",
      additionalCredentials: ["UGC NET in Commerce and Management"],
      specialization: "Marketing, HR, General Management, Strategic Management",
    },
    {
      name: "Indu",
      designation: "Faculty",
      qualification: "B.Com, M.Com",
      additionalCredentials: ["UGC NET Commerce"],
      specialization: "HRM and Economics",
    },
    {
      name: "Parul Verma",
      designation: "Faculty",
      qualification: "B.Com (H), M.Com",
      additionalCredentials: ["UGC NET Commerce"],
      specialization: "Accounts and Economics",
    },
    {
      name: "Manisha",
      designation: "Faculty",
      qualification: "B.Com, M.Com",
      additionalCredentials: ["UGC NET Commerce"],
      specialization: "Management and Economics",
    },
  ],
};

export function getFacultyForDepartment(slug) {
  return facultyByDepartment[slug] || [];
}

export function getHodForDepartment(slug) {
  return getFacultyForDepartment(slug).find((faculty) => faculty.designation === "Head of Department") || null;
}

export const departments = [
  {
    slug: "physics",
    name: "Department of Physics",
    shortName: "Physics",
    category: "Science",
    description: "Explore the principles of matter, energy, motion, electricity, optics and the physical world through theory, demonstrations and practical learning.",
    objective: "Build a strong foundation in physical concepts, scientific reasoning, measurement, experimentation and problem-solving.",
    highlights: ["Concept-focused teaching", "Practical demonstrations", "Scientific observation", "Problem-solving sessions"],
    pages: sciencePages,
    pageContent: {
      about: { title: "About the Physics Department", intro: "The Physics Department introduces students to the laws and models that explain the natural world, from mechanics and heat to electricity, magnetism, waves and modern physics.", sections: [{ heading: "Learning approach", body: "Lessons combine core concepts, worked examples, demonstrations and guided practical activities. Students are encouraged to ask questions, interpret observations and connect theory with everyday applications." }, { heading: "Learning outcomes", bullets: ["Understand fundamental laws and physical quantities.", "Develop measurement, observation and analytical skills.", "Interpret graphs, equations and experimental results.", "Apply scientific reasoning to academic and practical problems."] }] },
      laboratory: { title: "Physics Laboratory", intro: "The Physics Laboratory supports practical learning through demonstrations and experiments related to the syllabus. Equipment availability and experiment schedules should be confirmed with the department." + laboratoryClosedNotice, sections: [{ heading: "Practical learning", bullets: ["Measurement and error analysis", "Mechanics and properties of matter", "Electricity and magnetism", "Optics and related experiments"] }, { heading: "Laboratory guidelines", bullets: ["Follow the instructor's safety instructions.", "Handle instruments carefully and return them after use.", "Record observations accurately in the practical file.", "Report damaged equipment or unsafe conditions immediately."] }] },
    },
  },
  {
    slug: "chemistry",
    name: "Department of Chemistry",
    shortName: "Chemistry",
    category: "Science",
    description: "Study the composition, properties and transformations of matter through chemical principles, analytical thinking and practical investigation.",
    objective: "Develop an understanding of chemical concepts, laboratory practice, safe handling and scientific interpretation.",
    highlights: ["Chemical concepts", "Practical demonstrations", "Laboratory safety", "Analytical reasoning"],
    pages: sciencePages,
    pageContent: {
      about: { title: "About the Chemistry Department", intro: "The Chemistry Department helps students understand matter, chemical reactions, atomic structure, bonding, solutions and the role of chemistry in everyday life and industry.", sections: [{ heading: "Learning approach", body: "Students learn through classroom explanation, worked problems, demonstrations and supervised practical work aligned with the approved syllabus." }, { heading: "Learning outcomes", bullets: ["Understand fundamental chemical laws and models.", "Use chemical terminology, equations and calculations.", "Interpret observations and experimental results.", "Recognise safe and responsible laboratory practice."] }] },
      laboratory: { title: "Chemistry Laboratory", intro: "The Chemistry Laboratory provides a setting for supervised experiments and practical work. Students should follow the current laboratory timetable and instructions issued by the department." + laboratoryClosedNotice, sections: [{ heading: "Practical learning areas", bullets: ["Basic laboratory techniques", "Qualitative and quantitative analysis", "Solutions and chemical reactions", "Observation, calculation and result writing"] }, { heading: "Safety rules", bullets: ["Wear required protective equipment.", "Never taste chemicals or pipette by mouth.", "Read labels before using any reagent.", "Dispose of materials only as instructed by the teacher."] }] },
    },
  },
  {
    slug: "mathematics",
    name: "Department of Mathematics",
    shortName: "Mathematics",
    category: "Science",
    description: "Strengthen logical reasoning and quantitative skills through mathematical concepts, proofs, calculations and real-world problem-solving.",
    objective: "Help students develop accuracy, abstract reasoning, mathematical communication and confidence with quantitative problems.",
    highlights: ["Logical reasoning", "Problem-solving practice", "Quantitative aptitude", "Concept revision"],
    pages: commonAcademicPages,
    pageContent: {
      about: { title: "About the Mathematics Department", intro: "The Mathematics Department focuses on logical thinking, mathematical methods and the use of quantitative tools to solve academic and practical problems.", sections: [{ heading: "Core learning areas", bullets: ["Algebra and functions", "Calculus and analytical methods", "Geometry and related topics", "Statistics and quantitative reasoning, where included in the syllabus"] }, { heading: "Learning outcomes", bullets: ["Explain mathematical ideas clearly.", "Select suitable methods to solve problems.", "Show steps and verify results.", "Apply quantitative reasoning to further study and competitive examinations."] }] },
    },
  },
  {
    slug: "life-sciences",
    name: "Life Science Department",
    shortName: "Life Science",
    category: "Life Sciences",
    description: "Explore the diversity of living organisms, from plants and animals to microorganisms, through biological study and scientific observation.",
    objective: "Develop biological understanding, scientific curiosity and awareness of life and biodiversity.",
    highlights: ["Botany", "Zoology", "Microbiology", "Biodiversity"],
    pages: sciencePages,
    pageContent: {
      about: { title: "About the Life Science Department", intro: "The Life Science Department brings together the study of plants, animals and microorganisms. Students develop an understanding of living systems through biological concepts, observation and practical learning.", sections: [{ heading: "Learning areas", bullets: ["Plant science and botany", "Animal science and zoology", "Microbiology and living systems", "Biodiversity and conservation"] }, { heading: "Learning approach", body: "Students are encouraged to connect biological concepts with observation, practical work and current scientific understanding." }] },
    },
  },
  {
    slug: "geography",
    name: "Department of Geography",
    shortName: "Geography",
    category: "Social Sciences",
    description: "Understand places, landscapes, people and environments using maps, spatial thinking, field observation and geographic methods.",
    objective: "Develop map-reading, spatial analysis, environmental understanding and awareness of human–environment relationships.",
    highlights: ["Map interpretation", "Physical and human geography", "Environment and resources", "Spatial thinking"],
    pages: sciencePages,
    pageContent: {
      about: { title: "About the Geography Department", intro: "Geography studies the physical features of Earth and the patterns of human activity across places, regions and environments.", sections: [{ heading: "Learning areas", bullets: ["Physical geography and landforms", "Human and regional geography", "Maps, scale and spatial representation", "Resources, environment and sustainability"] }, { heading: "Learning outcomes", bullets: ["Read and interpret maps and geographic information.", "Explain relationships between people and environments.", "Compare places and regions using evidence.", "Develop awareness of environmental challenges."] }] },
      laboratory: { title: "Geography Practical / Map Work", intro: "Geography practical learning may include map work, interpretation of spatial data and other exercises specified by the syllabus." + laboratoryClosedNotice, sections: [{ heading: "Practical learning areas", bullets: ["Map reading and interpretation", "Scale, direction and symbols", "Graphical presentation of geographic data", "Field observations and report writing where scheduled"] }, { heading: "Student preparation", body: "Bring the required practical notebook and instruments specified by the department. Confirm fieldwork dates and practical requirements with faculty." }] },
    },
  },
  {
    slug: "arts",
    name: "Department of Arts",
    shortName: "Arts",
    category: "Arts",
    description: "Study society, history, geography, languages and political ideas through the humanities and social sciences.",
    objective: "Build subject knowledge, critical thinking, communication and understanding of people, culture and society.",
    highlights: ["Geography", "History", "Political Science", "Hindi"],
    pages: commonAcademicPages,
    pageContent: {
      about: { title: "About the Arts Department", intro: "The Arts Department brings together humanities and social science subjects, supporting students as they explore people, places, history, language and political ideas.", sections: [{ heading: "Learning areas", bullets: ["Geography and the environment", "History and society", "Political Science", "Hindi language and literature"] }, { heading: "Learning approach", body: "Coursework encourages close reading, clear communication, evidence-based thinking and an understanding of diverse perspectives." }] },
    },
  },
  {
    slug: "commerce",
    name: "Department of Commerce",
    shortName: "Commerce",
    category: "Commerce",
    description: "Develop an understanding of business, accounting, finance, economics and the principles that support responsible commercial decision-making.",
    objective: "Build business awareness, numerical confidence, communication skills and a foundation for careers and further study in commerce.",
    highlights: ["Accounting fundamentals", "Business and economics", "Financial awareness", "Career preparation"],
    pages: commonAcademicPages,
    pageContent: {
      about: { title: "About the Commerce Department", intro: "The Commerce Department introduces students to the language and practices of business, accounting, finance, economics and management.", sections: [{ heading: "Learning areas", bullets: ["Accounting principles and financial statements", "Business organisation and management", "Economics and commercial awareness", "Business communication and quantitative skills"] }, { heading: "Learning outcomes", bullets: ["Understand basic commercial terminology.", "Interpret accounting and business information.", "Strengthen numerical and analytical skills.", "Explore further study and career pathways in commerce-related fields."] }] },
    },
  },
  {
    slug: "computer-science",
    name: "Department of Computer Science",
    shortName: "Computer Science",
    category: "Computing",
    description: "Build digital literacy and computational thinking through computer fundamentals, programming concepts and practical technology skills.",
    objective: "Develop problem decomposition, logical thinking, responsible technology use and a foundation for continued learning in computing.",
    highlights: ["Computer fundamentals", "Programming concepts", "Digital skills", "Computational thinking"],
    pages: sciencePages,
    pageContent: {
      about: { title: "About the Computer Science Department", intro: "The Computer Science Department helps students understand computer systems, software, data and the problem-solving methods used in computing.", sections: [{ heading: "Learning areas", bullets: ["Computer fundamentals and operating systems", "Programming logic and algorithms", "Digital tools and data handling", "Internet, security and responsible technology use"] }, { heading: "Learning outcomes", bullets: ["Explain core computer concepts.", "Develop step-by-step solutions to problems.", "Practise programming and digital tasks where included in the course.", "Use technology responsibly and securely."] }] },
      laboratory: { title: "Computer Laboratory", intro: "The Computer Laboratory supports guided practical sessions, digital learning and computing exercises based on the course syllabus and available systems." + laboratoryClosedNotice, sections: [{ heading: "Practical learning", bullets: ["Computer operation and file management", "Programming exercises where included", "Office and productivity applications", "Internet research and digital safety"] }, { heading: "Laboratory rules", bullets: ["Use assigned systems responsibly.", "Do not install software or change system settings without permission.", "Keep login credentials private.", "Save work as instructed and log out after use."] }] },
    },
  },
  {
    slug: "saturday-aptitude-test",
    name: "Saturday Aptitude Test",
    shortName: "Saturday Aptitude Test",
    category: "Competitive Exam Preparation",
    description: "A weekly practice initiative designed to help students prepare consistently for competitive examinations through aptitude questions and review.",
    objective: "Encourage regular practice, improve speed and accuracy, and help students identify topics that need more revision.",
    highlights: ["Weekly Saturday practice", "Quantitative aptitude", "Logical reasoning", "Performance review"],
    pages: [
      { label: "About the Test", slug: "about", icon: "book-open" },
      { label: "Test Schedule", slug: "schedule", icon: "calendar-days" },
      { label: "Practice Questions", slug: "practice-questions", icon: "notebook-text" },
      { label: "Previous Tests", slug: "previous-tests", icon: "history" },
      { label: "Results & Performance", slug: "results", icon: "chart-no-axes-column-increasing" },
    ],
    pageContent: {
      about: { title: "About the Saturday Aptitude Test", intro: "The Saturday Aptitude Test is intended as a regular practice opportunity for students preparing for competitive examinations. It can cover quantitative aptitude, reasoning, English and general awareness depending on the test plan.", sections: [{ heading: "Why take part?", bullets: ["Build a consistent weekly study routine.", "Practise answering questions within a time limit.", "Identify strengths and topics for revision.", "Learn from review sessions and feedback."] }, { heading: "Participation", body: "Students should confirm registration requirements, the test venue or online mode, syllabus and reporting time through the college's official notice or designated coordinator." }] },
      schedule: { title: "Saturday Test Schedule", intro: "The test is planned as a Saturday practice activity. Exact dates, reporting times, venue and subject coverage must be announced by the college coordinator.", sections: [{ heading: "Before each test", bullets: ["Check the latest official notice.", "Confirm the syllabus and question format.", "Arrive or log in before the reporting time.", "Bring permitted stationery or login details as instructed."] }, { heading: "Schedule notice", body: "No unverified dates or timings are published on this page. Please use the latest college notice for the confirmed schedule." }] },
      "practice-questions": { title: "Practice Questions", intro: "Use practice questions to revise core aptitude concepts and improve accuracy before each weekly test.", sections: [{ heading: "Suggested practice areas", bullets: ["Percentages, ratio and proportion", "Averages, profit and loss", "Number series and simplification", "Logical reasoning and analytical puzzles", "Reading comprehension and vocabulary where applicable"] }, { heading: "Practice routine", body: "Attempt questions independently first, check your answers, and note the concepts behind mistakes. Ask the test coordinator or faculty for approved question sets." }] },
      "previous-tests": { title: "Previous Tests", intro: "Previous test papers and answer keys can be used to understand question patterns and monitor improvement when they have been officially released.", sections: [{ heading: "How to use previous papers", bullets: ["Attempt the paper under timed conditions.", "Mark questions that took too long.", "Review incorrect answers and underlying concepts.", "Repeat weak topics before the next test."] }, { heading: "Availability", body: "Upload approved previous papers and answer keys to this page when the college makes them available." }] },
      results: { title: "Results & Performance", intro: "A results page can help students review their score, accuracy and progress across weekly tests.", sections: [{ heading: "Suggested performance indicators", bullets: ["Total score and percentage", "Correct and incorrect responses", "Time management", "Topic-wise strengths and areas for improvement"] }, { heading: "Privacy", body: "Individual scores should be shared only through an authorised college process. Do not publish personal student information without permission." }] },
    },
  },
  {
    slug: "non-teaching-staff",
    name: "Non-Teaching Staff",
    shortName: "Non-Teaching Staff",
    category: "College Staff",
    description: "Meet the support teams who help maintain day-to-day college operations, student services, campus facilities and academic administration.",
    objective: "Help students and visitors understand the relevant support functions and how to contact the appropriate college office.",
    highlights: ["Student support services", "Campus operations", "Office coordination", "Facilities support"],
    pages: staffPages,
    pageContent: {
      "staff-directory": { title: "Non-Teaching Staff Directory", intro: "This page is intended to list authorised non-teaching staff and their official responsibilities.", sections: [{ heading: "Directory fields", bullets: ["Staff member's name", "Designation or role", "Office or department", "Official contact details, if approved for publication"] }, { heading: "Directory information", body: "Add verified staff names and contact details supplied by the college administration. Do not publish personal phone numbers without permission." }] },
      responsibilities: { title: "Office Responsibilities", intro: "Non-teaching teams support the college's daily operations and help students find the right office for routine queries.", sections: [{ heading: "Common support functions", bullets: ["Office and record assistance", "Student enquiry routing", "Campus and facility coordination", "Administrative documentation support"] }, { heading: "For assistance", body: "Please contact the relevant college office during its published working hours. Specific responsibilities should be confirmed by the administration." }] },
      contact: { title: "Non-Teaching Staff Contact Information", intro: "Use the college's officially published office contact details to reach the appropriate support team.", sections: [{ heading: "Contact guidance", bullets: ["Mention your purpose clearly.", "Include your course or class when relevant.", "Avoid sending sensitive documents to unofficial contacts.", "Check office hours before visiting."] }, { heading: "Add official details", body: "Insert the verified college office phone number, email address and office hours here." }] },
    },
  },
  {
    slug: "administrative-staff",
    name: "Administrative Staff",
    shortName: "Administrative Staff",
    category: "College Administration",
    description: "Find information about administrative support, office coordination and the official channels for common college enquiries.",
    objective: "Make it easier for students, parents and visitors to identify the correct administrative office for their query.",
    highlights: ["Office coordination", "Student and parent enquiries", "Records and documentation", "Administrative support"],
    pages: [
      { label: "Administration Overview", slug: "about", icon: "building-2" },
      { label: "Staff Directory", slug: "staff-directory", icon: "users" },
      { label: "Office Responsibilities", slug: "responsibilities", icon: "clipboard-list" },
      { label: "Contact Information", slug: "contact", icon: "phone" },
    ],
    pageContent: {
      about: { title: "Administrative Overview", intro: "The college administration coordinates routine institutional processes and helps direct students, parents and visitors to the appropriate office.", sections: [{ heading: "Administrative support may include", bullets: ["General enquiries and office coordination", "Records and documentation processes", "Guidance on college notices and procedures", "Routing requests to the responsible department"] }, { heading: "Official information", body: "For current policies, deadlines and office timings, follow the latest notices issued by the college." }] },
      "staff-directory": { title: "Administrative Staff Directory", intro: "Use this directory to list verified administrative roles and the official channels for contacting each office.", sections: [{ heading: "Recommended details", bullets: ["Name and designation", "Office or area of responsibility", "Official email or extension", "Office hours, where applicable"] }, { heading: "Publishing note", body: "Add only verified information approved by the college. Do not invent names, titles or contact details." }] },
      responsibilities: { title: "Administrative Office Responsibilities", intro: "Administrative offices help coordinate institutional services and guide visitors to the correct process or team.", sections: [{ heading: "Common areas", bullets: ["General administration", "Student records and documentation", "Enquiry and visitor guidance", "Communication of official notices"] }, { heading: "Need help?", body: "Describe your query clearly and contact the office responsible for that service. Requirements and procedures may vary by request." }] },
      contact: { title: "Administrative Contact Information", intro: "Contact the college through verified official phone numbers, email addresses or in-person office channels.", sections: [{ heading: "Before contacting the office", bullets: ["Keep your question and relevant reference details ready.", "Check official notices for deadlines.", "Use only college-approved contact channels.", "Do not share passwords or banking PINs."] }, { heading: "Add verified contacts", body: "Replace this text with the college's confirmed administrative phone number, email address and office hours." }] },
    },
  },
];

export function getDepartmentBySlug(slug) {
  return departments.find((department) => department.slug === slug);
}

export function getDepartmentPage(department, pageSlug) {
  if (!department) return null;
  return department.pages.find((page) => page.slug === pageSlug) || null;
}

export function getDepartmentPageContent(department, pageSlug) {
  if (!department) return null;
  return department.pageContent?.[pageSlug] || null;
}
