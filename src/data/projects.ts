import type { Project } from '../types/project';

// Each object drives both its card and its case-study dialog. `featured` ones show first.
export const projects: Project[] = [
  {
    "id": "kenal",
    "title": "Kenal-E: E-Waste Sorting Assistant",
    "shortTitle": "Kenal-E.",
    "date": "Sep–Oct 2026",
    "category": "Computer Vision / Unsupervised Learning",
    "description": "Extracted visual features with ViT-Base and DINOv3, then built hierarchical clustering with UMAP, HDBSCAN, and Farthest Point Sampling.",
    "summary": "An e-waste sorting assistant that discovers patterns across thousands of electronic waste images.",
    "tools": [],
    "methods": [
      "ViT",
      "DINOv3",
      "UMAP",
      "HDBSCAN"
    ],
    "link": "https://github.com/deiraaisyar/kenal-e.git",
    "linkLabel": "GitHub",
    "live": "https://kenal-e.vercel.app/",
    "thumb": "/assets/project_thumbnails/kenal-e.png",
    "variant": "image",
    "featured": true,
    "headline": "Understanding e-waste diversity.",
    "challenge": "How can we identify electronic waste categories and conditions from unlabeled images? This project explores sorting through visual representations.",
    "approach": "Extracted visual features with ViT-Base and DINOv3, then built hierarchical clustering with UMAP, HDBSCAN, and Farthest Point Sampling.",
    "results": [
      {
        "value": "3,961",
        "label": "e-waste images"
      },
      {
        "value": "27",
        "label": "categories discovered"
      },
      {
        "value": "88",
        "label": "condition subclusters"
      }
    ],
    "note": "Bootstrap ARI 0.84 · p < 0.05"
  },
  {
    "id": "umkm",
    "title": "UMKM Customer Service AI",
    "shortTitle": "UMKM AI.",
    "date": "Jun 2026",
    "category": "Generative AI / Multimodal Search",
    "description": "Built an AI-powered Telegram customer-service bot for Indonesian SMEs integrating Google Gemini LLM for multi-domain conversation (product, payment, order tracking), multimodal semantic search with clip-ViT-B-32 and ChromaDB, and a Text-to-SQL pipeline for natural-language order lookup with read-only safety guards. Added a real-time Streamlit analytics dashboard tracking sentiment, rating distribution, per-user satisfaction, and response latency (P50/P95) — containerized with Docker and deployed on Google Cloud Platform.",
    "summary": "AI-powered customer service for Indonesian SMEs, delivered through Telegram.",
    "tools": [
      "Python",
      "ChromaDB",
      "Streamlit",
      "Docker",
      "Google Cloud"
    ],
    "link": "https://github.com/deiraaisyar/umkm-customer-service-ai",
    "linkLabel": "GitHub",
    "variant": "image",
    "featured": true,
    "headline": "Connecting customer information.",
    "challenge": "Product questions and order status requests require access to different data sources. This project connects conversations with search and order lookup.",
    "approach": "Integrated Gemini, multimodal semantic search, Text-to-SQL order lookup, and analytics into a Telegram bot, deployed with Docker and Google Cloud.",
    "results": [
      {
        "value": "Gemini",
        "label": "LLM-powered conversations"
      },
      {
        "value": "SQL",
        "label": "order status lookup"
      },
      {
        "value": "Cloud",
        "label": "Docker deployment"
      }
    ],
    "note": "Features and deployment are based on the CV; performance metrics have not been provided.",
    "thumb": "/assets/project_thumbnails/csbot-ai.png"
  },
  {
    "id": "waste",
    "title": "Waste Image Classification",
    "shortTitle": "Waste Classification.",
    "date": "Jul 2026",
    "category": "Computer Vision / Image Classification",
    "description": "Fine-tuned SigLIP 2 SO400M/14 with attention pooling, a two-stage hierarchical head, focal loss, and test-time augmentation.",
    "summary": "Classifying waste images into Recyclable, Electronic, and Organic categories.",
    "tools": [],
    "methods": [
      "SigLIP 2",
      "Attention pooling",
      "Focal loss",
      "TTA"
    ],
    "link": "https://github.com/deiraaisyar/waste-classification",
    "linkLabel": "GitHub",
    "variant": "waste",
    "featured": false,
    "headline": "Distinguishing waste categories.",
    "challenge": "Building a visual classifier for 26,527 waste images across three main groups: Recyclable, Electronic, and Organic.",
    "approach": "Fine-tuned SigLIP 2 SO400M/14 with attention pooling, a two-stage hierarchical head, focal loss, and test-time augmentation.",
    "results": [
      {
        "value": "26,527",
        "label": "waste images"
      },
      {
        "value": "99.29%",
        "label": "validation macro-F1"
      },
      {
        "value": "3",
        "label": "main categories"
      }
    ],
    "note": "Macro-F1 on the validation set, not a production evaluation."
  },
  {
    "id": "traffic-signal-violation-detection",
    "title": "Traffic Signal Violation Detection",
    "shortTitle": "Traffic Signal Violation Detection",
    "date": "May 2026",
    "category": "Computer Vision / Object Tracking",
    "description": "Built an end-to-end violation detection system using YOLO11 for object detection and a SORT Kalman filter for multi-vehicle tracking, with multi-stage image enhancement (Gamma, CLAHE, Unsharp) and HSV traffic-light classification with temporal smoothing — plus polygon ROIs, stop-line crossing logic, and ghost-tracker/ID remapping for occlusions.",
    "summary": "Built an end-to-end violation detection system using YOLO11 for object detection and a SORT Kalman filter for multi-vehicle tracking, with multi-stage image enhancement (Gamma, CLAHE, Unsharp) and HSV traffic-light classification with temporal smoothing — plus polygon ROIs, stop-line crossing logic, and ghost-tracker/ID remapping for occlusions..",
    "tools": [
      "Python",
      "OpenCV"
    ],
    "methods": [
      "YOLO"
    ],
    "link": "https://github.com/deiraaisyar/traffic-light-violation-detection.git",
    "linkLabel": "GitHub",
    "thumb": "/assets/project_thumbnails/finpro-pkac.png",
    "variant": "thumbnail",
    "featured": false
  },
  {
    "id": "crowd-localization-via-attention-guided-density-estimation",
    "title": "Crowd Localization via Attention-Guided Density Estimation",
    "shortTitle": "Crowd Localization via Attention-Guided Density Estimation",
    "date": "Sep 2025 – Oct 2025",
    "category": "Computer Vision / Density Estimation",
    "description": "Built a crowd-localization model with an EfficientNet-B1 backbone adapting SFANet for multi-scale feature extraction, plus a preprocessing pipeline generating Gaussian-smoothed density maps and binary attention maps. Achieved MAE 19.6 (detection) and 2.0 (localization) on Kaggle.",
    "summary": "Built a crowd-localization model with an EfficientNet-B1 backbone adapting SFANet for multi-scale feature extraction, plus a preprocessing pipeline generating Gaussian-smoothed density maps and binary attention maps.",
    "tools": [
      "Python",
      "PyTorch",
      "OpenCV"
    ],
    "link": "https://colab.research.google.com/drive/1Fy880LaIIWWxoB5efu_ny3iqqlCLDEiC",
    "linkLabel": "Open in Colab",
    "thumb": "/assets/project_thumbnails/sfanet-hology.png",
    "variant": "thumbnail",
    "featured": false,
    "results": [
      {
        "value": "19.6",
        "label": "Detection MAE"
      },
      {
        "value": "2.0",
        "label": "Localization MAE"
      }
    ]
  },
  {
    "id": "bisacare-ai",
    "title": "BISACare-AI",
    "shortTitle": "BISACare-AI",
    "date": "Jul 2025 – Sep 2025",
    "category": "Generative AI / Health Insurance",
    "description": "Developed an AI-powered health-insurance assistant for Indonesia integrating Google Document AI for KTP/policy/invoice scanning, Whisper transcription, a RAG chatbot, and Sentence-BERT + FAISS recommendations. Built a modular FastAPI backend with automated coverage analysis, claim-appeal PDF generation via Google Cloud Storage, and Docker deployment.",
    "summary": "Developed an AI-powered health-insurance assistant for Indonesia integrating Google Document AI for KTP/policy/invoice scanning, Whisper transcription, a RAG chatbot, and Sentence-BERT + FAISS recommendations.",
    "tools": [
      "Python",
      "FastAPI",
      "Docker",
      "Google Cloud"
    ],
    "link": "https://github.com/deiraaisyar/BISAcare-AI.git",
    "linkLabel": "GitHub",
    "thumb": "/assets/project_thumbnails/bisacare-compfest.png",
    "variant": "image",
    "featured": false
  },
  {
    "id": "recommendation-engine-for-jobs-courses-majors-careers",
    "title": "Recommendation Engine for Jobs, Courses, Majors & Careers",
    "shortTitle": "Recommendation Engine for Jobs, Courses, Majors & Careers",
    "date": "Jun 2025 – Jul 2025",
    "category": "Machine Learning / Recommendations",
    "description": "Built a multi-domain recommendation system for careers, jobs, courses, majors, and articles based on user interests, RIASEC scores, and skill profiles using Sentence Transformers and FAISS. Deployed scalable FastAPI endpoints integrating O*NET and Google Custom Search, backed by a modular scraping and embedding pipeline (LinkedIn, edX, BAN-PT).",
    "summary": "Built a multi-domain recommendation system for careers, jobs, courses, majors, and articles based on user interests, RIASEC scores, and skill profiles using Sentence Transformers and FAISS.",
    "tools": [
      "Python",
      "FastAPI"
    ],
    "link": "https://github.com/deiraaisyar/SISTECH-MLOps-FinalProject-Group7.git",
    "linkLabel": "GitHub",
    "thumb": "/assets/project_thumbnails/recommender-sistech.png",
    "variant": "thumbnail",
    "featured": false
  },
  {
    "id": "regional-fiscal-analysis-for-indonesia-2023",
    "title": "Regional Fiscal Analysis for Indonesia (2023)",
    "shortTitle": "Regional Fiscal Analysis for Indonesia (2023)",
    "date": "Jul 2025",
    "category": "Data Science / Analytics",
    "description": "Conducted EDA and visualized fiscal patterns across provinces using heatmaps, boxplots, and geospatial maps. Applied PCA and K-Means clustering to identify fiscal-disparity patterns and proposed data-driven recommendations for improving regional equity in fund allocation.",
    "summary": "Conducted EDA and visualized fiscal patterns across provinces using heatmaps, boxplots, and geospatial maps.",
    "tools": [
      "Python",
      "Pandas",
      "scikit-learn"
    ],
    "link": "https://colab.research.google.com/drive/1RiM9VxjrvzxtBcZwB_KD6JpLAl-JKflb?usp=sharing",
    "linkLabel": "Open in Colab",
    "thumb": "/assets/project_thumbnails/tkdd-techfest.png",
    "variant": "thumbnail",
    "featured": false
  },
  {
    "id": "optiweight-ai-integrated-health-recommendation-app",
    "title": "OptiWeight: AI-Integrated Health Recommendation App",
    "shortTitle": "OptiWeight: AI-Integrated Health Recommendation App",
    "date": "Apr 2025 – May 2025",
    "category": "Generative AI / Mobile Development",
    "description": "Developed a mobile app offering personalized weight-optimization plans by integrating Gemini AI with Android and Firebase for real-time health insights. Built a real-time Express.js backend API handling user data, AI prompt generation, authentication, and scalable cloud storage.",
    "summary": "Developed a mobile app offering personalized weight-optimization plans by integrating Gemini AI with Android and Firebase for real-time health insights.",
    "tools": [
      "Android",
      "JavaScript"
    ],
    "link": "https://github.com/deiraaisyar/optiweight-app",
    "linkLabel": "GitHub",
    "variant": "generic",
    "featured": false
  },
  {
    "id": "helmaware-smart-safety-monitoring-for-construction-workers",
    "title": "HelmAware: Smart Safety Monitoring for Construction Workers",
    "shortTitle": "HelmAware: Smart Safety Monitoring for Construction Workers",
    "date": "Jan 2025 – May 2025",
    "category": "Computer Vision / IoT",
    "description": "Built a safety-monitoring dashboard using YOLOv5 and IoT sensors to detect drowsiness and hazards, with Google Gemini AI providing conversational health guidance from Firebase worker data. Implemented a real-time alert system via Telegram bots and Ubidots, with a Streamlit frontend for sensor insights and AI chat.",
    "summary": "Built a safety-monitoring dashboard using YOLOv5 and IoT sensors to detect drowsiness and hazards, with Google Gemini AI providing conversational health guidance from Firebase worker data.",
    "tools": [
      "Python",
      "Streamlit"
    ],
    "methods": [
      "YOLOv5"
    ],
    "link": "https://github.com/deiraaisyar/helmaware-final",
    "linkLabel": "GitHub",
    "thumb": "/assets/project_thumbnails/helmaware-sic.png",
    "variant": "thumbnail",
    "featured": false
  }
];
