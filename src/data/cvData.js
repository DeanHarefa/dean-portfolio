import { useEffect, useState } from "react";
import { isSupabaseConfigured, supabase } from "../lib/supabaseClient";

// Default assets
import AboutImg from "../assets/Dean.png";
import DefaultCV from "../assets/CV - Dean Yankris Harefa.pdf";
import InternLetter from "../assets/Internship Certificate.png";

import Planner1 from "../assets/PlannerQc.png";
import Fiabci from "../assets/Fiabci.png";
import Planner2 from "../assets/Planner.png";
import KenshinImpact from "../assets/KenshinImpact.png";
import Unidiox from "../assets/Unidiox.png";
import BolangApp from "../assets/BolangApp.png";
import MusicToGo from "../assets/MusicToGo.png";
import SalesDashboard from "../assets/SalesDashboard.png";
import KaryaKartun from "../assets/KaryaKartun.png";
import Educom from "../assets/Educom.png";
import QABootcamp from "../assets/Coding.id.png";

import CSSLogo from "../assets/Bahasa Pemograman/CSS Logo.png";
import HTMLLogo from "../assets/Bahasa Pemograman/HTML Logo.png";
import ReactLogo from "../assets/Bahasa Pemograman/React Logo.png";
import GroovyLogo from "../assets/Bahasa Pemograman/Groovy Logo.png";
import JSLogo from "../assets/Bahasa Pemograman/JS Logo.png";
import MUILogo from "../assets/Bahasa Pemograman/MUI Logo.png";
import MYSQLLogo from "../assets/Bahasa Pemograman/MySQL Logo.png";
import TypeScriptLogo from "../assets/Bahasa Pemograman/TypeScript Logo.png";

export const ASSET_MAP = {
  aboutImg: AboutImg,
  defaultCv: DefaultCV,
  internLetter: InternLetter,
  QABootcamp,
  Planner1,
  Fiabci,
  Planner2,
  KenshinImpact,
  BolangApp,
  MusicToGo,
  Unidiox,
  SalesDashboard,
  KaryaKartun,
  Educom,
};

export const PROJECT_IMAGE_OPTIONS = [
  { key: "QABootcamp", label: "QA Bootcamp (Coding.id)" },
  { key: "Planner1", label: "Testing Planner" },
  { key: "Fiabci", label: "FIABCI" },
  { key: "Planner2", label: "Planner" },
  { key: "KenshinImpact", label: "Kenshin Impact" },
  { key: "BolangApp", label: "BolangApp" },
  { key: "MusicToGo", label: "MusicToGo" },
  { key: "Unidiox", label: "UniDIoX" },
  { key: "SalesDashboard", label: "Sales Dashboard" },
  { key: "KaryaKartun", label: "Karyakartun Dashboard" },
  { key: "Educom", label: "Educom Dashboard" },
];

export const PROGRAMMING_LOGOS = {
  HTML: { label: "HTML", src: HTMLLogo },
  CSS: { label: "CSS", src: CSSLogo },
  JS: { label: "JavaScript", src: JSLogo },
  TS: { label: "TypeScript", src: TypeScriptLogo },
  React: { label: "React", src: ReactLogo },
  MUI: { label: "Material UI", src: MUILogo },
  Groovy: { label: "Groovy", src: GroovyLogo },
  MySQL: { label: "MySQL", src: MYSQLLogo },
};

export const resolveAsset = (value, fallbackKey) => {
  if (!value) {
    return fallbackKey ? ASSET_MAP[fallbackKey] || "" : "";
  }
  if (ASSET_MAP[value]) {
    return ASSET_MAP[value];
  }
  return value;
};

export const useResolvedAssetUrl = (value, fallbackKey) => {
  const raw = resolveAsset(value, fallbackKey);
  const [resolvedUrl, setResolvedUrl] = useState(raw);

  useEffect(() => {
    if (!raw || !raw.startsWith("data:")) {
      setResolvedUrl(raw);
      return;
    }

    let objectUrl = "";
    try {
      const [header, base64Data] = raw.split(",");
      const mimeMatch = header.match(/data:([^;]+);/);
      const mimeType = mimeMatch ? mimeMatch[1] : "application/pdf";
      const binary = atob(base64Data);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: mimeType });
      objectUrl = URL.createObjectURL(blob);
      setResolvedUrl(objectUrl);
    } catch (err) {
      console.error("Failed to create Blob URL from data URL:", err);
      setResolvedUrl(raw);
    }

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [raw]);

  return resolvedUrl;
};

export const STORAGE_KEY = "dean_portfolio_cv_data_v1";
const CV_EVENT_NAME = "cvDataUpdated";

export const defaultCvData = {
  about: {
    subtitle: "My Introduction",
    description:
      "Quality Assurance professional with over a year of experience in testing websites, mobile applications, and APIs. Skilled in utilizing tools such as AS400, spreadsheets, Postman, and Kibana for log analysis to ensure product quality. Passionate about collaborating with teams to maintain high standards and improve user satisfaction through meticulous testing and analysis.",
    image: "aboutImg",
    cvUrl: "defaultCv",
    cvFileName: "CV - Dean Yankris Harefa.pdf",
    experienceTitle: "Experience",
    experienceSubtitle: "> 1 Year Working",
    experienceItems: [
      {
        id: "exp-cert-1",
        title: "Certificate of Professional Competence at Ciputra Group",
        url: "internLetter",
        isDownload: true,
      },
    ],
    certificationTitle: "Certification",
    certificationSubtitle: "6 certification",
    certificationItems: [
      {
        id: "cert-1",
        title: "Quality Assurance Engineer",
        url: "https://coding.id/sertifikat/7B9LVZJM",
      },
      {
        id: "cert-2",
        title: "TOEFL PREPARATION BOOTCAMP",
        url: "https://drive.google.com/file/d/1kNNZP9hmNYoyadCkWxu47F6Fio8GnHbf/view?usp=sharing",
      },
      {
        id: "cert-3",
        title: "SOFTWARE QUALITY ASSURANCE FOR MOBILE APP",
        url: "https://drive.google.com/file/d/1H0-6o36KD8Pi9ljlJY0w6Ue4p0tUdmtL/view?usp=sharing",
      },
      {
        id: "cert-4",
        title: "DATA ANALYSIS: FULLSTACK INTENSIVE BOOTCAMP",
        url: "https://drive.google.com/file/d/1CVtvA4IGk5A9y7eEtZQakEDXBCNYaZYZ/view?usp=sharing",
      },
      {
        id: "cert-5",
        title: "Intro to Data Analytics",
        url: "https://drive.google.com/file/d/1Sh0cI6-IGdmS9ssvNrhx2gDH8o3e_rb3/view?usp=sharing",
      },
      {
        id: "cert-6",
        title: "UML using Visual Paradigm",
        url: "https://drive.google.com/file/d/1BS0IF5iomJ3kLbMm-6EvI0nQFF0aOCYL/view?usp=sharing",
      },
    ],
  },

  skills: {
    subtitle: "My technical level",
    softSkills: [
      { id: "soft-1", name: "Teamwork", level: "" },
      { id: "soft-2", name: "Collaboration", level: "" },
      { id: "soft-3", name: "Critical Thinking", level: "" },
      { id: "soft-4", name: "Problem Solving", level: "" },
      { id: "soft-5", name: "Time Management", level: "" },
      { id: "soft-6", name: "Communication", level: "" },
      { id: "soft-7", name: "Analytical", level: "" },
      { id: "soft-8", name: "Detail-oriented", level: "" },
      { id: "soft-9", name: "Adaptable", level: "" },
    ],
    hardSkills: [
      { id: "hard-1", name: "React JS", level: "" },
      { id: "hard-2", name: "MySQL", level: "" },
      { id: "hard-3", name: "Defect Tracking & Management", level: "" },
      { id: "hard-4", name: "Design Interface", level: "" },
      { id: "hard-5", name: "Design UML", level: "" },
      { id: "hard-6", name: "Manual Testing", level: "" },
      { id: "hard-7", name: "Automation Testing", level: "" },
      { id: "hard-8", name: "Web Testing", level: "" },
      { id: "hard-9", name: "Mobile Testing", level: "" },
      { id: "hard-10", name: "API Testing", level: "" },
    ],
    tools: [
      { id: "tool-1", name: "Katalon Studio", level: "" },
      { id: "tool-2", name: "Kibana", level: "" },
      { id: "tool-3", name: "As 400", level: "" },
      { id: "tool-4", name: "Postman", level: "" },
      { id: "tool-5", name: "Microsoft Excel", level: "" },
      { id: "tool-6", name: "Visual Paradigm", level: "" },
      { id: "tool-7", name: "Tableau", level: "" },
      { id: "tool-8", name: "Figma", level: "" },
    ],
    languages: [
      { id: "lang-1", name: "Indonesian", level: "Native" },
      { id: "lang-2", name: "English", level: "Intermediate" },
    ],
  },

  professionalExperience: {
    subtitle: "Work history",
    items: [
      {
        id: "pe-1",
        icon: "uil uil-bug",
        titleLine1: "Quality Assurance",
        titleLine2: "Manual Tester",
        modalTitle: "Quality Assurance & Testing",
        companyPeriod: "Bank Mandiri Tbk (JUN 2024 - Now)",
        responsibilities: [
          "Conducted Website Testing",
          "Created Defect Documentation Using JIRA",
          "Developed Test Cases",
          "Performed API Testing Using Postman",
          "Monitoring api logs or data using kibana/elastic",
          "Checked Host Using AS400",
          "Tested Applications on Branch Delivery System (BDS)",
        ],
      },
      {
        id: "pe-2",
        icon: "uil uil-arrow",
        titleLine1: "Front End",
        titleLine2: "Developer & QA",
        modalTitle: "Create and Quality Control Website",
        companyPeriod: "Ciputra Group (FEB 2023 - FEB 2024)",
        responsibilities: [
          "Develope Features For Planner Website Using Next JS",
          "Fixing Bug In Planner Website",
          "Checking Planner Website for bug",
          "Creating Design Interface Using Figma",
          "Create Test Case Using Tuskr and Microsft Excel",
        ],
      },
      {
        id: "pe-3",
        icon: "uil uil-edit",
        titleLine1: "Project",
        titleLine2: "Leader",
        modalTitle: "Monitoring Project Website",
        companyPeriod: "Ciputra Group (AUG 2023 - SEPT 2023)",
        responsibilities: [
          "Monitoring progress of FIABCI Website",
          "Conducting Website Inspections",
          "Presenting Progress With Site Supervisor",
          "Creating Page Using Wordpress",
          "Reporting Bug Or Improvement To The Vendor",
          "Manual Testing Website",
        ],
      },
    ],
  },

  qualification: {
    subtitle: "My Personel Journey",
    education: [
      {
        id: "edu-1",
        title: "Computer Science",
        subtitle: "Bina Nusantara University",
        period: "2020 - 2024",
      },
      {
        id: "edu-2",
        title: "Senior High School",
        subtitle: "SMAN 4 KABUPATEN TANGERANG",
        period: "2016 - 2019",
      },
      {
        id: "edu-3",
        title: "Junior High School",
        subtitle: "SMP CITRA ISLAMI",
        period: "2013 - 2016",
      },
      {
        id: "edu-4",
        title: "Elementary School",
        subtitle: "SD CITRA ISLAMI",
        period: "2007 - 2013",
      },
    ],
    experience: [
      {
        id: "qexp-1",
        title: "QA Manual Tester",
        subtitle: "PT Bank Mandiri Tbk",
        period: "2024 - Now",
      },
      {
        id: "qexp-2",
        title: "Front End Developer",
        subtitle: "Ciputra Group",
        period: "2023 - 2024",
      },
    ],
  },

  portfolio: {
    subtitle: "My Project From 2020 - Now",
    categories: ["all", "Qa", "ui", "web", "data viz", "uml"],
    projects: [
      {
        id: 11,
        image: "QABootcamp",
        title: "Final Project QA Bootcamp",
        category: ["Qa"],
        description: "",
        services: [
          "This project was part of a QA Bootcamp course at Coding.id, where I conducted comprehensive testing on websites, mobile applications, and APIs. The testing process included both manual and automated methods. The website and mobile application tested were educational platforms offering Bootcamp programs, online courses, and various technology-related events. Additionally, I performed API testing focused on the login functionality.",
        ],
        tools: "Katalon Studio, Spreadsheet, Android Studio",
        programmingLogos: ["Groovy"],
        view: "https://drive.google.com/drive/folders/1tKQG9KWhxX203aYlZCoVqcLkapSjHt_8?usp=sharing",
        download: "https://github.com/DeanHarefa/Automation.git",
      },
      {
        id: 1,
        image: "Planner1",
        title: "Testing Planner",
        category: ["Qa"],
        description: "",
        services: [
          "In this project, I conducted testing on the Planner website. I created test scenarios using a spreadsheet, which were then implemented through automation testing using Katalon Studio. Within Katalon Studio, I utilized the record and play feature as well as scripting. Any bugs or improvements identified in the Planner website were documented in the bug reporting section of the spreadsheet.",
        ],
        tools: "Katalon Studio, Spreadsheet",
        programmingLogos: [],
        view: "https://docs.google.com/spreadsheets/d/1yXZdgHQGBq35aQ7BiU6Tikej3amxwCpCjUQ0TmL6JDU/edit?hl=id#gid=1779765338",
        download:
          "https://drive.google.com/drive/folders/1LRla-gWemj_HsXYkvkqYNcb0X5_9xRrX?usp=sharing",
      },
      {
        id: 2,
        image: "Fiabci",
        title: "FIABCI",
        category: ["Qa"],
        description: "Internship at Ciputra Group",
        services: [
          "This project is one that I worked on during my internship in 2023. This project is one that I worked on during my internship in 2023. This project is a website created by a vendor using WordPress. This website contains details about FIABCI events, including event rundowns, speaker information, and other relevant information regarding FIABCI event. In this project, i become project manager. My responsibilities include monitoring the progress of FIABCI websites developed by our vendors and conducting website inspections.",
        ],
        tools: "Wordpress, Spreadsheet",
        programmingLogos: [],
        view: "https://fiabci2023tmi.com/login/",
        download: "",
      },
      {
        id: 3,
        image: "Planner2",
        title: "Planner",
        category: ["web", "Qa"],
        description: "Internship at Ciputra Group",
        services: [
          "Just like the FIABCI project, Planner is also one of the projects worked on during the internship from 2023 to 2024. This project is a website project management tool. On this website can view employee workload, employee performance and collaboration between employees. In this project, I become  front end developer and QC. My responsibilities included developing several features for the Planner, fixing bugs, and conducting checks on the Planner website.",
        ],
        tools: "Visual Studio Code, Spreadsheet, Tuskr",
        programmingLogos: ["React", "MUI"],
        view: "https://v5.planner.dev.ciputra.one/authentication/login",
        download: "",
      },
      {
        id: 4,
        image: "KenshinImpact",
        title: "Kenshin Impact",
        category: ["web"],
        description: "Human and Computer Interaction | 2nd Semester",
        services: [
          "This is the result of my web project for the Human-Computer Interaction course in the second semester, named Kenshin Impact. In this project, I developed a gaming website that features detailed explanations of the game, information about the characters, and a gallery related to the game.",
        ],
        tools: "Visual Studio Code",
        programmingLogos: ["HTML", "CSS", "JS"],
        view: "",
        download:
          "https://drive.google.com/file/d/1NXYhshA4E_wyI612ZVUiHvvKo7uQl2JA/view?usp=sharing",
      },
      {
        id: 5,
        image: "BolangApp",
        title: "BolangApp",
        category: ["ui", "uml"],
        description: "IT Division Project",
        services: [
          "Bolang is an innovative mobile application designed to cater to the needs of tourism and cultural education in Indonesia, especially during the COVID-19 pandemic when physical travel is restricted. This application offers a virtual solution that allows users to explore the natural beauty and cultural diversity of Indonesia from the comfort of their homes. With Bolang, users can access detailed information about tourist destinations, explore engaging photo and video galleries, and learn about the customs and traditions of the various ethnic groups in Indonesia.",
          "In this project, I designed and iterated prototype wireframes and mockups, testing usability to ensure that every navigation element and interaction is intuitive for users with different levels of technological proficiency. Additionally, I also created the UML design for the BolangAPP application.",
        ],
        tools: "Figma, Visual Paradigm",
        programmingLogos: [],
        view: "https://www.figma.com/proto/bdr82QZfSkoRNgBdQ3U4EF/Untitled?node-id=1-9&scaling=scale-down&page-id=0%3A1&starting-point-node-id=11%3A66&mode=design&t=1bOoqxZdg9Pw3ov0-1",
        download:
          "https://docs.google.com/document/d/1sPYnZovTMC0BP1S1S6YrXhDQjHBa5xCX/edit?usp=sharing&ouid=103730989736629347463&rtpof=true&sd=true",
      },
      {
        id: 6,
        image: "MusicToGo",
        title: "MusicToGo",
        category: ["ui"],
        description: "Artificial Intelligence | 3rd Semester",
        services: [
          "Music To GO is a mobile music streaming application that provides users with the convenience of listening to and enjoying music from various genres and artists. In addition to offering streaming services, the app also allows users to purchase music albums from a range of artists, both local and international. In this project, I was responsible for designing the user interface (UI) and user experience (UX) for Music To GO. My duties included developing an attractive visual concept and ensuring intuitive navigation, making it easier for users to access the various features available in the app.",
        ],
        tools: "Figma",
        programmingLogos: [],
        view: "https://www.figma.com/proto/P4mdvhrzMyGn2uNEhTwa8r/Entre-Ai-MusicToGo?node-id=408-617&scaling=min-zoom&page-id=408%3A160&starting-point-node-id=408%3A1055&show-proto-sidebar=1&mode=design&t=r3HQKZkuv7CDEqs3-1",
        download: "",
      },
      {
        id: 7,
        image: "Unidiox",
        title: "UniDIoX",
        category: ["uml"],
        description: "Database Design | 4th Semester",
        services: [
          "UniDiox is a project conducted in the Database Design course during the fourth semester. As a company focused on clothing production and distribution, UniDIoX aims to develop a database capable of managing and displaying information from each sales and purchase transaction. In this project, I was responsible for designing the database architecture, starting from creating the Entity Relationship Diagram (ERD) to the implementation stage of the database to manage every sales and purchase transaction.",
        ],
        tools: "Visual Paradigm, Microsoft SQL Server Management",
        programmingLogos: ["MySQL"],
        view: "",
        download:
          "https://drive.google.com/file/d/1DPm5f9RxI_Lzuqqyt3q2Xd5gJgwPoyZa/view?usp=sharing",
      },
      {
        id: 8,
        image: "SalesDashboard",
        title: "Sales Dashboard",
        category: ["data viz"],
        description: "Information Visualization | 5th Semester",
        services: [
          'The "Seller Dashboard" project was part of the Data Visualization course in the fifth semester. This dashboard is designed to visually represent the sales performance of items by sellers. Throughout this project, I developed various data visualizations to depict sales performance, including pie charts, bar charts, line charts, area charts, and column charts.',
        ],
        tools: "Tableau",
        programmingLogos: [],
        view: "",
        download:
          "https://drive.google.com/file/d/1Z9gS4_HX9ezMV9hWJRv0L7GT3e-GHtZI/view?usp=sharing",
      },
      {
        id: 9,
        image: "KaryaKartun",
        title: "Karyakartun Dashboard",
        category: ["data viz"],
        description: "Information Visualization | 5th Semester",
        services: [
          "PT. Karyakartun operates in the office supplies, furniture, and technology products sector. However, the company faces challenges due to manual transaction processes, which complicates sales analysis. Additionally, PT. Karyakartun struggles with evaluating employee performance, product sales, and customer loyalty.In this project, I developed a dashboard to address these issues by providing clear analysis results. Before creating the dashboard, I conducted data cleaning and integration using Tableau Prep Builder. The final dashboard was built in Tableau to visualize and solve the company’s key challenges.",
        ],
        tools: "Tableau, Tableau Prep Builder",
        programmingLogos: [],
        view: "",
        download:
          "https://drive.google.com/file/d/1UJ2aDCEI64Ueryj2jE_lkWSgtPIjqtgr/view?usp=sharing",
      },
      {
        id: 10,
        image: "Educom",
        title: "Educom Dashboard",
        category: ["data viz", "web"],
        description: "Information Visualization | 5th Semester",
        services: [
          "PT. Educom is a leading supplier, distributor, and retailer of laptops in Europe that has been operating successfully since 2018 and consistently seeks annual growth. The company is keen to understand its development over the past five years across various aspects such as annual profit, customer distribution, and product performance.",
          "In this project, I have developed a website that displays data visualizations concerning the company's profit, customer loyalty, and product and brand performance. These visualizations are designed to provide deep insights that will assist PT. Educom in analyzing its progress since its establishment in 2018.",
        ],
        tools: "Tableau, Tableau Prep Builder",
        programmingLogos: [],
        view: "https://mustanklee.github.io/web-infiz-group-5/five",
        download: "",
      },
    ],
  },

  contact: {
    subtitle: "Contact Me",
    talkTitle: "Talk to me",
    formTitle: "Write me your job offer",
    items: [
      {
        id: "soc-email",
        platform: "Email",
        value: "dean.harefa10@gmail.com",
        url: "mailto:dean.harefa10@gmail.com",
        icon: "bx bx-mail-send",
        buttonText: "Write me",
        showInContact: true,
        showInHome: false,
        showInFooter: false,
      },
      {
        id: "soc-wa",
        platform: "Whatsapp",
        value: "081219085341",
        url: "https://wa.me/6281219085341",
        icon: "bx bxl-whatsapp",
        buttonText: "Write me",
        showInContact: true,
        showInHome: false,
        showInFooter: false,
      },
      {
        id: "soc-ig",
        platform: "Instagram",
        value: "@dean_harefa",
        url: "https://www.instagram.com/dean_harefa/",
        icon: "bx bxl-instagram",
        buttonText: "Write me",
        showInContact: true,
        showInHome: false,
        showInFooter: true,
      },
      {
        id: "soc-linkedin",
        platform: "LinkedIn",
        value: "in/deanharefa",
        url: "https://www.linkedin.com/in/deanharefa/",
        icon: "uil uil-linkedin",
        buttonText: "Connect",
        showInContact: false,
        showInHome: true,
        showInFooter: false,
      },
      {
        id: "soc-github",
        platform: "GitHub",
        value: "DeanHarefa",
        url: "https://github.com/DeanHarefa",
        icon: "uil uil-github-alt",
        buttonText: "Visit",
        showInContact: false,
        showInHome: true,
        showInFooter: false,
      },
      {
        id: "soc-fb",
        platform: "Facebook",
        value: "DeanH24",
        url: "https://www.facebook.com/DeanH24/",
        icon: "bx bxl-facebook",
        buttonText: "Visit",
        showInContact: false,
        showInHome: false,
        showInFooter: true,
      },
    ],
  },
};

export const mergeCvData = (parsed = {}) => ({
  about: { ...defaultCvData.about, ...(parsed.about || {}) },
  skills: { ...defaultCvData.skills, ...(parsed.skills || {}) },
  professionalExperience: {
    ...defaultCvData.professionalExperience,
    ...(parsed.professionalExperience || {}),
  },
  qualification: {
    ...defaultCvData.qualification,
    ...(parsed.qualification || {}),
  },
  portfolio: { ...defaultCvData.portfolio, ...(parsed.portfolio || {}) },
  contact: { ...defaultCvData.contact, ...(parsed.contact || {}) },
});

export const getCvData = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultCvData;
    return mergeCvData(JSON.parse(raw));
  } catch (err) {
    console.error("Failed to parse stored CV data:", err);
    return defaultCvData;
  }
};

export const saveCvData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event(CV_EVENT_NAME));
};

export const saveCvDataToRemote = async (data) => {
  saveCvData(data);

  if (!isSupabaseConfigured || !supabase) {
    return { synced: false, reason: "Supabase belum dikonfigurasi" };
  }

  const { error } = await supabase.from("cv_profiles").upsert(
    {
      id: "main",
      data,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" }
  );

  if (error) {
    throw error;
  }

  return { synced: true };
};

let remoteFetchPromise = null;

export const fetchCvDataFromRemote = async (force = false) => {
  if (!isSupabaseConfigured || !supabase) return null;
  if (remoteFetchPromise && !force) return remoteFetchPromise;

  remoteFetchPromise = (async () => {
    try {
      const { data: row, error } = await supabase
        .from("cv_profiles")
        .select("data")
        .eq("id", "main")
        .maybeSingle();

      if (error) {
        console.error("Gagal mengambil data CV dari Supabase:", error);
        return null;
      }

      if (row && row.data) {
        const merged = mergeCvData(row.data);
        saveCvData(merged);
        return merged;
      }
      return null;
    } catch (err) {
      console.error("Error saat fetch Supabase:", err);
      return null;
    }
  })();

  return remoteFetchPromise;
};

export const uploadAssetToStorage = async (file, folder = "uploads") => {
  if (isSupabaseConfigured && supabase) {
    const ext = file.name.split(".").pop() || "bin";
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const filePath = `${folder}/${Date.now()}-${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from("cv-assets")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: true,
        contentType: file.type || (ext === "pdf" ? "application/pdf" : undefined),
      });

    if (uploadError) {
      throw uploadError;
    }

    const { data: publicUrlData } = supabase.storage
      .from("cv-assets")
      .getPublicUrl(filePath);

    return { url: publicUrlData.publicUrl, isRemote: true };
  }

  // Fallback lokal (Data URL) jika Supabase belum dikonfigurasi
  if (file.size > 2.5 * 1024 * 1024) {
    throw new Error(
      "Ukuran file melebihi 2.5 MB. Aktifkan Supabase Storage untuk upload file besar."
    );
  }

  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Gagal membaca file"));
    reader.readAsDataURL(file);
  });

  return { url: dataUrl, isRemote: false };
};

export const resetCvData = () => {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(CV_EVENT_NAME));
  return defaultCvData;
};

export const useCvData = () => {
  const [cvData, setCvData] = useState(getCvData);

  useEffect(() => {
    fetchCvDataFromRemote();
    const handleUpdate = () => setCvData(getCvData());
    window.addEventListener(CV_EVENT_NAME, handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener(CV_EVENT_NAME, handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  return cvData;
};
