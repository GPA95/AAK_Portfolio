import React from "react";
import ESHOP from "../assets/ESHOP.png";
import TDA from "../assets/TDA2.png";
import APW from "../assets/APW2.jpg";
import PDSR from "../assets/PDSR.jpg";
import SAW from "../assets/SAW3.jpg";
import DVBI from "../assets/Graphs.png";
import SGPAI from "../assets/SGPAI.png";
import KaggleF1 from "../assets/KaggleF1.png";
import FPG from "../assets/FPG.png";
import TEDxIUL from "../assets/TEDxIUL.png";

const projects = [
  {
    title: "F1 Pitstop Predictor",
    category: "Machine Learning",
    summary: "LightGBM model that predicts whether an F1 driver will pit on the next lap.",
    problem: "Race strategy teams need to anticipate when a driver will pit to optimize tyre strategy and track position.",
    solution: "A LightGBM binary classifier trained on tabular race telemetry and strategy features to predict a pit stop on the next lap.",
    tech: ["Python", "Pandas", "Scikit-learn", "LightGBM"],
    outcome: "0.9454 ROC AUC on the public leaderboard of Kaggle’s Playground Series S6E5, using a validated baseline pipeline.",
    image: KaggleF1,
    githubLink: "https://github.com/GPA95/F1_Pitstop_Predictor",
  },
  {
    title: "Study Guide & Personal Assistant (SGPA)",
    category: "AI Application",
    summary: "AI study companion that explains concepts, summarizes PDFs and runs quizzes in one chat.",
    problem: "Students struggle to organize and summarize scattered study material for exams and need personalized help.",
    solution: "A Streamlit chat app using the Gemini API to explain concepts, summarize notes and PDFs, and generate, solve and evaluate quizzes.",
    tech: ["Python", "Streamlit", "Gemini API", "PyPDF2"],
    outcome: "Used by 100+ students for exam preparation; 10 GitHub stars and 7 forks.",
    image: SGPAI,
    githubLink: "https://github.com/GPA95/SGPA",
    liveLink: "https://sgpai-study-buddy.streamlit.app/",
  },
  {
    title: "TEDxIntegralUniversity Website",
    category: "Web Development",
    summary: "Official event website for publicity, venue details and ticket registration.",
    problem: "The TEDxIntegralUniversity 2026 event needed an official website for publicity, information and ticket bookings.",
    solution: "Built assigned pages, including the Venue page with Google Maps and travel cards, and made every page responsive across devices. As repo owner, managed the codebase, code reviews and the branch/PR workflow for 4 contributors.",
    tech: ["Next.js", "React", "JavaScript", "CSS", "Git", "GitHub"],
    outcome: "Shipped a responsive frontend with a clean contributor workflow; backend and payments were handled in a separate team repo.",
    image: TEDxIUL,
    githubLink: "https://github.com/GPA95/TEDxIUL",
    liveLink: "https://te-dx-iul.vercel.app/",
  },
  {
    title: "Tourism Dataset Analytics",
    category: "Data Analytics",
    summary: "Exploratory analysis of seasonal tourism trends and traveler behavior.",
    problem: "Tourism businesses need to understand seasonal trends and traveler behavior from raw data.",
    solution: "Cleaned and explored a hypothetical tourism dataset and visualized its key patterns.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    outcome: "Practiced data cleaning, EDA and building clear visual narratives.",
    image: TDA,
    githubLink: "https://github.com/GPA95/tourism-dataset-analytics",
  },
  {
    title: "Online Retail Business Insights",
    category: "Data Visualization",
    summary: "Tableau dashboards on sales and customer segmentation from raw retail data.",
    problem: "Raw retail data is hard for stakeholders to interpret without visual aids.",
    solution: "Preprocessed retail data in Python and built interactive Tableau dashboards for sales and segmentation insights.",
    tech: ["Python", "Pandas", "Tableau"],
    outcome: "Turned raw data into actionable business insights.",
    image: DVBI,
    githubLink: "https://github.com/GPA95/Online_Retail_Data_Viz",
  },
  {
    title: "Front-Page Generator",
    category: "Open Source",
    summary: "Open-source contributions to a front-page generator for assignments and lab reports.",
    problem: "Students need a consistent, easy way to generate correctly formatted front pages for assignments and lab reports.",
    solution: "Added a theme toggle, an Academic Session field, client-side validation and a JSON-driven catalog to an open-source static generator.",
    tech: ["JavaScript", "CSS", "Git", "PDF generation"],
    outcome: "Contribution merged into the main project, improving robustness and UX.",
    image: FPG,
    githubLink: "https://github.com/GPA95/GPA95_FPG/",
  },
  {
    title: "Pendulum-Driven Spherical Robot",
    category: "Robotics",
    summary: "Self-balancing spherical robot with PID motion control and wireless app control.",
    problem: "Wheeled robots struggle with agile, omnidirectional movement in tight spaces.",
    solution: "A pendulum-driven spherical robot with PID-controlled motion, obstacle avoidance and wireless app control.",
    tech: ["MATLAB", "Simulink", "NodeMCU", "C++"],
    outcome: "Achieved agile, precise navigation and dynamic stabilization.",
    image: PDSR,
    githubLink: "https://github.com/abdulmalik812/Spherical_Robot",
  },
  {
    title: "Personal Portfolio Website",
    category: "Web Development",
    summary: "Responsive React portfolio with theme toggle and project galleries.",
    problem: "I needed a professional online presence to showcase my skills and work.",
    solution: "A responsive React portfolio with a dynamic theme toggle, skill grid, experience and project sections.",
    tech: ["HTML", "CSS", "JavaScript", "React", "Netlify"],
    outcome: "Practiced responsive design and React component architecture.",
    image: APW,
    githubLink: "https://github.com/GPA95/AAK_Portfolio",
  },
  {
    title: "E-SHOP Departmental Store",
    category: "Backend",
    summary: "Python and SQL e-commerce backend with authentication, carts and orders.",
    problem: "Local stores need digital systems to manage products and process orders efficiently.",
    solution: "A backend system handling product listings, user authentication, shopping carts and order processing.",
    tech: ["Python", "SQL", "NumPy", "Pandas", "Matplotlib"],
    outcome: "Practiced Python programming and SQL database operations.",
    image: ESHOP,
    githubLink: "https://github.com/GPA95/ESHOP",
  },
  {
    title: "Student Academic Workspace",
    category: "Productivity Tool",
    summary: "No-code Notion dashboard for courses, assignments, exams and timetables.",
    problem: "Students lack an integrated tool to manage courses, exams, assignments and timetables.",
    solution: "An all-in-one Notion dashboard with static and database-driven modules for academic planning.",
    tech: ["Notion", "Databases", "Formulas", "Rollups"],
    outcome: "Published on the Notion Marketplace with 27+ downloads.",
    image: SAW,
    githubLink: "https://github.com/GPA95/Student_Academic_Workspace_Notion",
  },
];

export default projects;