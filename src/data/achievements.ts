import type { Achievement } from '../types/experience';

// Newest first. Add `photo` to hang an award as a polaroid.
export const achievements: Achievement[] = [
  {
    "title": "Finalist — Smart Logistics Datathon 2026",
    "rank": "top 20",
    "highlight": "Top 20 worldwide, working with 80 GB of supply-chain data",
    "org": "The Chinese University of Hong Kong · Nov 2026",
    "desc": "Reached the top 20 worldwide. Processed 80 GB of Hong Kong aviation, maritime, and airport supply-chain data with Parquet and Python, and proposed a solution for e-commerce supply chains in Hong Kong.",
    "badge": "International",
    "type": "finalist",
    "when": 202611
  },
  {
    "title": "Finalist — Big Data Challenge Satria Data 2026",
    "rank": "top 12",
    "highlight": "Top 12 of 400 teams nationwide",
    "org": "Ministry of Higher Education, Science, and Technology · Oct 2026",
    "desc": "Top 12 out of 400 teams nationwide. Qualified through the preliminary round with an e-waste classification model, then advanced to the semi-final and final with an unsupervised approach that became Kenal-E.",
    "badge": "National",
    "type": "finalist",
    "when": 202610
  },
  {
    "title": "1st Place — CIMSAThon",
    "rank": "1st",
    "photo": "/assets/images/cimsathon-group.jpeg",
    "org": "CIMSA Nasional · May 2026",
    "desc": "Built a mobile & web MVP for personalized medication recommendations using RAG-based doctor verification and a Fuzzy TOPSIS decision framework.",
    "badge": "National",
    "type": "win",
    "when": 202605
  },
  {
    "title": "Finalist — Data Analytics Competition FindIT 2026",
    "rank": "5th",
    "highlight": "5th of 300+ teams, face anti-spoofing at F1-macro 0.97",
    "org": "UGM · May 2026",
    "desc": "Built a face anti-spoofing model (F1-macro 0.97) using NaFlexViT with FPN and CDC, placing 5th out of 300+ teams.",
    "badge": "National",
    "type": "finalist",
    "when": 202605
  },
  {
    "title": "3rd Place — Data Mining HOLOGY 8.0",
    "rank": "3rd",
    "photo": "/assets/images/hology-group.jpeg",
    "org": "Brawijaya University · Oct 2025",
    "desc": "Developed a crowd detection (MAE 19.6) and localization (MAE 2.0) model using SFANet with an EfficientNet-B1 backbone.",
    "badge": "National",
    "type": "win",
    "when": 202510
  },
  {
    "title": "Finalist — AI Innovation Challenge COMPFEST 17",
    "rank": "final",
    "highlight": "RAG chatbot and recommenders for BISACare",
    "org": "University of Indonesia · Sep 2025",
    "desc": "Built AI features for BISACare — a health-insurance app with insurance/hospital recommenders, a RAG chatbot, and automated claim-status analysis.",
    "badge": "National",
    "type": "finalist",
    "when": 202509
  },
  {
    "title": "1st Place — Data Analytics TECHFEST 2025",
    "rank": "1st",
    "photo": "/assets/images/techfest-sendiri.jpeg",
    "org": "BINUS University · Jul 2025",
    "desc": "Led regional fiscal analysis of Indonesia's 2023 fund-allocation data, applying PCA and K-Means clustering to surface disparity patterns and actionable recommendations.",
    "badge": "National",
    "type": "win",
    "when": 202507
  },
  {
    "title": "1st Place — Data Royale 2024",
    "rank": "1st",
    "highlight": "Top-performing predictive model on Kaggle",
    "org": "OmahTI UGM & Kotak Riset Sistem Cerdas UGM · Oct 2024",
    "desc": "Developed a top-performing predictive model on Kaggle to win a department-scale data-mining competition.",
    "badge": "Department",
    "type": "win",
    "when": 202410
  },
  {
    "title": "3rd Place — Logic Competition CITE UP 2023",
    "rank": "3rd",
    "highlight": "C++ code analysis and logic puzzles",
    "org": "Pertamina University · Nov 2023",
    "desc": "Recognized for logical problem solving and algorithmic thinking in a competition involving C++ code analysis and puzzles.",
    "badge": "National",
    "type": "win",
    "when": 202311
  },
  {
    "title": "Finalist — National Paper Research",
    "rank": "top 10",
    "highlight": "Eco-enzyme strategy to reduce water pollutants",
    "org": "Ministry of Environment and Forestry, Republic of Indonesia · Aug 2023",
    "desc": "Selected as a national finalist (top 10) with a proposed eco-enzyme strategy to reduce water pollutants in Setu Babakan.",
    "badge": "National",
    "type": "finalist",
    "when": 202308
  }
];
