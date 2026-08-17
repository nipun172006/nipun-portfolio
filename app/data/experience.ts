export type ExperienceRole = {
  id: string;
  displayTitle: string;
  officialTitle: string | null;
  engagementType: "Part-time";
  current: boolean;
  approximatePeriod: string;
  startDate: string | null;
  expectedEndDate: string | null;
  endDate: string | null;
  confirmedHighlights: string[];
  technologiesOrSubjects: string[];
  subjectsTaught: string[];
  approximateStudentsSupported: string | null;
  sessionFrequency: string | null;
  reviewedAssignmentsOrProjects: boolean | null;
  conductedEvaluations: boolean | null;
  preparedTeachingMaterial: boolean | null;
  coordinatedWithInstructors: boolean | null;
  verifiedOutcomesOrRecognition: string[];
};

export type ExperienceData = {
  heading: string;
  progressionSummary: string;
  roles: ExperienceRole[];
};

/**
 * Public experience data only. Compensation and private documents never belong
 * in this file. The section renders up to three confirmed highlights per role.
 */
export const teachingExperience: ExperienceData = {
  heading: "Teaching Assistant experience",
  progressionSummary:
    "Progressing from broad first-year Computer Science teaching to a current, specialised MERN full-stack appointment.",
  roles: [
    {
      id: "ta-mern",
      displayTitle: "Teaching Assistant — MERN Full-Stack Development",
      officialTitle: "Teaching Assistant — MERN Full-Stack Development",
      engagementType: "Part-time",
      current: true,
      approximatePeriod: "3 months · ongoing",
      startDate: "August 2026",
      expectedEndDate: "November 2026",
      endDate: null,
      confirmedHighlights: [
        "Supports a cohort of 40 students across MongoDB, Express, React, and Node.js through two labs each week and additional exam-time or on-demand help sessions.",
        "Reviews assignments and full-stack projects, conducts evaluations, and helps debug frontend, API, database, and integration issues.",
        "Prepares teaching material and coordinates with instructors to reinforce application structure, testing, and practical debugging habits.",
      ],
      technologiesOrSubjects: ["MongoDB", "Express", "React", "Node.js"],
      subjectsTaught: [],
      approximateStudentsSupported: "40 students",
      sessionFrequency: "Two labs per week, plus additional sessions before exams and whenever needed",
      reviewedAssignmentsOrProjects: true,
      conductedEvaluations: true,
      preparedTeachingMaterial: true,
      coordinatedWithInstructors: true,
      verifiedOutcomesOrRecognition: [],
    },
    {
      id: "ta-first-year-cs",
      displayTitle: "Teaching Assistant — First-Year Computer Science Curriculum",
      officialTitle: "Buddy — First-Year Computer Science Curriculum",
      engagementType: "Part-time",
      current: false,
      approximatePeriod: "Approximately 1 year",
      startDate: "August 2025",
      expectedEndDate: null,
      endDate: "June 2026",
      confirmedHighlights: [
        "Mentored approximately 30 first-year students through coursework doubts, progress check-ins, and academic guidance.",
        "Conducted or assisted office hours, labs, and class-wide doubt sessions approximately three times per week.",
        "Reviewed assignments and projects, conducted evaluations, prepared learning material, and coordinated with instructors and program owners.",
      ],
      technologiesOrSubjects: [
        "Programming",
        "Discrete Mathematics",
        "Web Development",
        "DSA I–II",
        "React",
        "Linear Algebra",
        "Probability & Statistics",
        "Data Analytics",
        "DBMS",
        "Operating Systems",
      ],
      subjectsTaught: [
        "Discrete Mathematics",
        "Introduction to Computer Programming",
        "Web Development 101",
        "DSA 101",
        "Linear Algebra",
        "Web Development II",
        "Building Interactive Web Applications with React",
        "Fundamental Data Structures & Applications (DSA II)",
        "Probability & Statistics",
        "Introduction to Data Analytics",
        "Introduction to Database Management Systems",
        "Operating Systems",
      ],
      approximateStudentsSupported: "Approximately 30 students",
      sessionFrequency: "Office hours and labs approximately three times per week for the full class",
      reviewedAssignmentsOrProjects: true,
      conductedEvaluations: true,
      preparedTeachingMaterial: true,
      coordinatedWithInstructors: true,
      verifiedOutcomesOrRecognition: [],
    },
  ],
};
