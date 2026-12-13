import type { Experience } from '../types/experience';

// category: "work" is listed first, "org" goes under leadership & community.
export const experiences: Experience[] = [
  {
    "title": "Programming Laboratory Teaching Assistant",
    "highlight": "C++ lab sessions: conditionals, loops & searching",
    "org": "UGM · On-site (Yogyakarta, Indonesia)",
    "date": "Sep 2026 – Dec 2026",
    "category": "work",
    "when": 202609,
    "desc": "Assisted Faizah, S.Kom., M.Kom. in delivering C++ programming laboratory sessions covering conditional statements, loops, searching, and problem-solving exercises, while grading student assignments.",
    "points": ["Assisted Faizah, S.Kom., M.Kom. in delivering C++ programming laboratory sessions covering conditional statements, loops, searching, and problem-solving exercises, while grading student assignments."]
  },
  {
    "title": "AI Engineer Intern",
    "highlight": "Multi-agent system with RAG for 1,000+ users",
    "org": "GetCore.ID · Hybrid (Yogyakarta, Indonesia)",
    "date": "Aug 2026 – Dec 2026",
    "desc": "Built a role-based multi-agent system (customer, partner, admin) for Santo Suruh, an Indonesian errand and odd-job service, serving 1,000+ users with custom RAG (PostgreSQL full-text + pgvector) and backend guardrails validating LLM actions. Optimized partner payout lookup, cutting latency from 11–12 s to ~1.5 s in a production read-only comparison.",
    "points": ["Built a role-based multi-agent system (customer, partner, admin) for Santo Suruh, an Indonesian errand and odd-job service, serving 1,000+ users with custom RAG (PostgreSQL full-text + pgvector) and backend guardrails validating LLM actions.", "Optimized partner payout lookup, cutting latency from 11–12 s to ~1.5 s in a production read-only comparison."],
    "category": "work",
    "when": 202608
  },
  {
    "title": "Data Engineer Freelancer",
    "highlight": "Automated ETL pipelines with Apache Airflow",
    "org": "PT Global Data Inspirasi · Remote (Yogyakarta, Indonesia)",
    "date": "Jan 2026 – Jul 2026",
    "desc": "Analyzed raw Excel datasets from an aviation company to extract and benchmark key data handling and landing costs. Engineered automated ETL pipelines using Apache Airflow to ingest unstructured flight data into structured databases, and supported CRS documentation to align pipeline architecture with client needs.",
    "points": ["Analyzed raw Excel datasets from an aviation company to extract and benchmark key data handling and landing costs.", "Engineered automated ETL pipelines using Apache Airflow to ingest unstructured flight data into structured databases, and supported CRS documentation to align pipeline architecture with client needs."],
    "category": "work",
    "when": 202601
  },
  {
    "title": "Data Science & Artificial Intelligence Lead",
    "highlight": "8 of 9 mentees won or reached national finals",
    "org": "OMAH TI UGM · On-site (Yogyakarta, Indonesia)",
    "date": "Dec 2025 – Dec 2026",
    "desc": "Mentored 9 junior staff across ML, NLP, computer vision, RAG, MLOps, and AI agents through hands-on sessions. Led the team to strong outcomes — 8 of 9 members won or became finalists in national-level data and AI competitions.",
    "category": "org",
    "when": 202512
  },
  {
    "title": "Data Science & Artificial Intelligence Vice Lead",
    "highlight": "Mentored 18 members for GEMASTIK",
    "org": "KOMATIK UGM · On-site (Yogyakarta, Indonesia)",
    "date": "Dec 2025 – Dec 2026",
    "desc": "Mentored 18 members across ML, NLP, computer vision, and deep learning through hands-on sessions for the most competitive IT competition in Indonesia, GEMASTIK.",
    "category": "org",
    "when": 202512
  },
  {
    "title": "Research and Competition Staff",
    "highlight": "Led Data Royale 2025 for 25 freshman teams",
    "org": "Kotak Riset Sistem Cerdas UGM",
    "date": "Aug 2025 – Nov 2026",
    "category": "org",
    "when": 202508,
    "desc": "Served as Project Officer for Data Royale 2025, leading a department-scale data science competition for 25 freshman teams on multiclass classification of poisonous mushrooms."
  },
  {
    "title": "Hacker Member",
    "org": "Google Developer Group on Campus UGM · On-site (Yogyakarta, Indonesia)",
    "date": "Nov 2024 – Jun 2025",
    "desc": "Built OptiWeight, a personalized body composition monitoring app integrating Gemini AI, Express.js, Android, and Firebase. Implemented AI-driven chat support and real-time data sync to deliver smart feedback and actionable health insights.",
    "category": "org",
    "when": 202411
  },
];
