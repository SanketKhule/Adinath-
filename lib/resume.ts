export const profile = {
  firstName: "Adinath",
  lastName: "Nannavare",
  fullName: "Adinath Shyam Nannavare",
  initials: "AN",
  role: "Software Developer",
  focus: "Data & Analytics",
  location: "Chhatrapati Sambhajinagar, Maharashtra",
  shortLocation: "Chhatrapati Sambhajinagar, MH",
  email: "Aadinath0018@gmail.com",
  phoneDisplay: "+91 98344 13123",
  phoneHref: "tel:+919834413123",
  linkedinUrl: "https://www.linkedin.com/in/aadi18",
  linkedinDisplay: "linkedin.com/in/aadi18",
  cvUrl: "/Adinath-Nannavare-CV.pdf",
  availability: "Open to entry-level Software Developer roles",
} as const;

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export const tickerKeywords = [
  "Python",
  "SQL",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Power BI",
  "Tableau",
  "Pandas",
  "NumPy",
  "MS Excel",
  "Tkinter",
  "OpenPyXL",
  "Data Analytics",
] as const;

export const pillars = [
  {
    index: "01",
    title: "Builder’s mindset",
    text: "I learn by building: a hospital emergency records system and dashboard-based applications that turn data into something usable.",
  },
  {
    index: "02",
    title: "Data fluency",
    text: "From Excel and SQL to Pandas, NumPy and Power BI, I enjoy cleaning, querying and visualising data until the picture is clear.",
  },
  {
    index: "03",
    title: "Business context",
    text: "An MBA in Marketing and a background in Economics help me ask why something matters before working out how to build it.",
  },
] as const;

export type SkillGroup = {
  index: string;
  title: string;
  items: readonly string[];
  blurb?: string;
  span: string;
  featured?: boolean;
  chart?: boolean;
  wide?: boolean;
};

export const skillGroups: readonly SkillGroup[] = [
  {
    index: "01",
    title: "Programming",
    items: ["Python (Basic)"],
    blurb: "Desktop tools with Tkinter and scripts powered by OpenPyXL.",
    span: "lg:col-span-4",
    featured: true,
  },
  {
    index: "02",
    title: "Python Libraries",
    items: ["Pandas", "NumPy"],
    blurb: "Data wrangling and numerical computing for analysis.",
    span: "lg:col-span-4",
  },
  {
    index: "03",
    title: "Data Visualization",
    items: ["Power BI", "Tableau"],
    blurb: "Turning raw numbers into readable dashboards and reports.",
    span: "lg:col-span-4",
    chart: true,
  },
  {
    index: "04",
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB"],
    blurb: "Relational and document databases for storing and querying data.",
    span: "lg:col-span-5",
  },
  {
    index: "05",
    title: "Data Analytics",
    items: ["Data analysis fundamentals", "Statistical concepts"],
    span: "lg:col-span-4",
  },
  {
    index: "06",
    title: "Productivity Tools",
    items: ["MS Excel", "PowerPoint"],
    span: "lg:col-span-3",
  },
  {
    index: "07",
    title: "Core Computer Science",
    items: [
      "Object-Oriented Programming (OOPS)",
      "DBMS",
      "Data Structures & Algorithms",
      "Operating System Fundamentals",
      "Computer Networking",
    ],
    span: "lg:col-span-12",
    wide: true,
  },
];

export const featuredProject = {
  index: "01",
  title: "Hospital Emergency Management System",
  stack: ["Python", "Tkinter", "OpenPyXL", "MS Excel"],
  highlights: [
    "Desktop application built with Python and Tkinter to register and manage emergency patient records.",
    "Uses OpenPyXL to read and write patient information directly in Excel workbooks.",
    "Automates record-keeping to cut manual paperwork and keep patient data easy to access.",
  ],
  steps: [
    {
      index: "01",
      title: "Register",
      text: "A Tkinter form captures emergency patient details at the desk.",
    },
    {
      index: "02",
      title: "Store",
      text: "OpenPyXL writes each record into structured Excel workbooks.",
    },
    {
      index: "03",
      title: "Access",
      text: "Records stay organised and quick to retrieve, with far less paperwork.",
    },
  ],
  previewRows: [
    { id: "EMG-01", width: "72%", status: "Registered", tone: "green" },
    { id: "EMG-02", width: "54%", status: "In review", tone: "amber" },
    { id: "EMG-03", width: "64%", status: "Registered", tone: "green" },
  ],
} as const;

export const education = [
  {
    year: "2026",
    qualification: "MBA — Marketing",
    institution: "Deogiri College of Engineering & Management Studies",
    result: "CGPA 6.91",
  },
  {
    year: "2023",
    qualification: "B.A. — Economics",
    institution: "Graduation",
    result: "60.58%",
  },
  {
    year: "12th",
    qualification: "Higher Secondary Certificate (HSC)",
    institution: "Shivchhatrapati College",
    result: "58.60%",
  },
] as const;

export const certifications = [
  "Bajaj Finserv",
  "AI Dashboard using Microsoft Power BI",
  "Data Analytics Essentials",
  "AI-Powered SEO Masterclass",
] as const;

export const areasOfInterest = [
  "Data analysis & interpretation",
  "Data visualization & reporting",
  "Working with spreadsheets & databases",
  "Database management & SQL",
  "Data cleaning & processing",
] as const;

export const languages = ["Hindi", "Marathi", "English"] as const;

export const personalInterests = ["Learning new technologies", "Cricket"] as const;
