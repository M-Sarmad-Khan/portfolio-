export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  outcome: string;
  role: string;
  year: string;
  period: string;
  status: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  problem: string;
  whatIBuilt: string;
  keyDecisions: string[];
  result: string;
  repoUrl?: string;
  demoUrl?: string;
  thesisUrl?: string;
}

export interface ResearchItem {
  id: string;
  period: string;
  metric: string;
  domain: string;
  title: string;
  institution: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export const siteContent = {
  name: "Muhammad Sarmad Khan",
  shortName: "Sarmad Khan",
  role: "AI Engineer — Vision, LLMs & Agentic Systems",
  heroSummary:
    "B.S. Artificial Intelligence graduate from FAST-NUCES and former Research Assistant at DFKI Germany. I build production RAG pipelines, distill vision models for edge deployment, and design agentic workflows.",
  location: "Islamabad, PK · Remote",
  availability: "Open to AI engineering and applied ML roles",
  email: "khansardarms@gmail.com",
  github: "https://github.com/M-Sarmad-Khan",
  githubHandle: "github.com/M-Sarmad-Khan",
  linkedin: "https://linkedin.com/in/m-sarmad-khan-",
  linkedinHandle: "linkedin.com/in/m-sarmad-khan-",
  thesisPdfUrl: "/FormMate_FYP_Thesis.pdf",
  about: {
    paragraphs: [
      "I graduated with a B.S. in Artificial Intelligence from FAST-NUCES (2022–2026) and worked as a remote Research Assistant at DFKI Germany.",
      "My work connects computer vision (CNNs, ResNet, Vision Transformers, YOLOv11, Knowledge Distillation) with agentic LLM systems (sub-second RAG pipelines, domain fine-tuning, and structured extraction).",
    ],
    facts: [
      { label: "Degree", value: "B.S. Artificial Intelligence, FAST-NUCES (2022–2026)" },
      { label: "Research Lab", value: "DFKI Germany (Remote)" },
      { label: "Location", value: "Islamabad, Pakistan · Remote Worldwide" },
      { label: "English", value: "IELTS Academic 7.0" },
    ],
  },
  skills: [
    {
      group: "Computer Vision",
      items: ["CNNs", "ResNet", "Vision Transformers", "YOLOv11", "OpenCV", "Tesseract OCR"],
    },
    {
      group: "LLMs & Agentic AI",
      items: ["RAG Pipelines", "OpenRouter", "Groq LLM", "Gemini 1.5 Flash", "Structured JSON Extraction"],
    },
    {
      group: "ML & Compression",
      items: ["PyTorch", "KDLight Knowledge Distillation", "ONNX", "Scikit-learn", "Quantum ML"],
    },
    {
      group: "Engineering & Web",
      items: ["Python", "Django REST", "React", "Node.js", "PostgreSQL", "Flask", "Streamlit"],
    },
  ],
  industryExperience: [
    {
      role: "AI Engineer",
      company: "Owlvest · Part-time",
      period: "May 2025 – Dec 2025",
      location: "Islamabad, Pakistan · Remote",
      highlights: [
        "Built an end-to-end RAG pipeline serving users across Discord and LinkedIn, processing a 10MB knowledge base with sub-second retrieval.",
        "Fine-tuned LLMs for domain-specific financial reasoning, reducing hallucination rate for active users.",
      ],
    },
    {
      role: "Metrix Co-Lead",
      company: "Metrix Pakistan · Apprenticeship",
      period: "Aug 2024 – Mar 2025",
      location: "Pakistan",
      highlights: [
        "Co-led technical initiatives, community events, and student outreach across Pakistan.",
      ],
    },
    {
      role: "ML Intern",
      company: "Bytewise Limited · Internship",
      period: "Jun 2024 – Sep 2024",
      location: "Islamabad, Pakistan · Remote",
      highlights: [
        "Developed and evaluated machine learning and clinical CNN models in PyTorch.",
      ],
    },
    {
      role: "IT Executive Intern",
      company: "Doctor Billing Experts L.L.C · Internship",
      period: "Jun 2023 – Aug 2023",
      location: "Modesto, California, USA · Remote",
      highlights: [
        "Supported healthcare billing operations, data workflows, and technical systems.",
      ],
    },
  ],
  research: [
    {
      id: "R1",
      period: "Oct 2025 – Apr 2026",
      metric: "92% → 97% ACC",
      domain: "Medical Computer Vision & Model Compression",
      title: "Clinical Vision Optimization & KDLight Knowledge Distillation",
      institution: "DFKI · German Research Center for Artificial Intelligence",
      summary:
        "Investigated medical image classification across CNNs, ResNet architectures, and Vision Transformers on clinical datasets, pairing model tuning with KDLight knowledge distillation for resource-constrained edge deployment.",
      highlights: [
        "Lifted clinical classification accuracy from 92% to 97% through systematic tuning and refinement.",
        "Compressed heavy vision backbones into edge-ready student models using KDLight.",
      ],
      tags: ["Vision Transformers", "ResNet", "KDLight", "Knowledge Distillation", "Medical AI"],
    },
    {
      id: "R2",
      period: "Aug 2025 – Oct 2025",
      metric: "QUANTUM · SEC",
      domain: "Quantum Computing & Cybersecurity",
      title: "Foundational Investigations in Quantum-Resilient Systems",
      institution: "FAST-NUCES · Supervised by Dr. Najam Ul Hassan",
      summary:
        "Conducted foundational research at the intersection of quantum computing and cybersecurity, managing experimental design, literature synthesis, data preprocessing, and hyperparameter optimization.",
      highlights: [
        "Connected theoretical quantum-computing models with real-world system performance metrics.",
        "Executed reproducible experimental pipelines and hyperparameter sweeps independently.",
      ],
      tags: ["Quantum Computing", "Cybersecurity", "Experimental Design", "Hyperparameter Tuning"],
    },
    {
      id: "R3",
      period: "2025 – Jun 2026",
      metric: "97.5% CONF",
      domain: "Intelligent Document Processing (IDP)",
      title: "Template-Free Form Understanding via YOLOv11 & Spatial Clustering",
      institution: "FAST-NUCES · B.S. AI Final Year Thesis",
      summary:
        "Authored a 116-page thesis and modular pipeline uniting OpenCV preprocessing, custom 6-class YOLOv11 layout detection, two-pass spatial alignment clustering, and OpenRouter LLM JSON refinement.",
      highlights: [
        "97.5% table extraction confidence and 97.0% checkbox test accuracy on unseen layouts.",
        "5% Turnitin similarity index; validated by 250+ property-based tests.",
      ],
      tags: ["YOLOv11", "ONNX", "Spatial Clustering", "Tesseract OCR", "Agentic Refinement"],
    },
  ] as ResearchItem[],
  projects: [
    {
      slug: "formmate",
      index: "01",
      title: "FormMate",
      subtitle: "Document Analyzing & Form Automation",
      outcome: "97.5% table extraction confidence and 97.0% checkbox accuracy on unseen scanned forms without templates.",
      role: "Lead ML & Full-Stack Engineer (FYP)",
      year: "2026",
      period: "2025 – Jun 2026",
      status: "FYP Thesis · 2026",
      stack: ["YOLOv11", "ONNX", "OpenCV", "Tesseract OCR", "Django REST", "React", "PostgreSQL", "OpenRouter"],
      metrics: [
        { label: "Table Extraction Confidence", value: "97.5%" },
        { label: "Checkbox Test Accuracy", value: "97.0%" },
        { label: "Property-Based Tests", value: "250+" },
      ],
      problem:
        "Scanned paper forms vary in layout, skew, and density. Rigid template-based parsers break whenever a field shifts or a new form format arrives.",
      whatIBuilt:
        "Final Year Project at FAST-NUCES (supervised by Dr. Omar Usman and co-supervised by Dr. Bilal Jan). FormMate converts scanned paper forms into structured JSON using OpenCV preprocessing, a custom 6-class YOLOv11 ONNX detector, heuristic spatial clustering, and OpenRouter LLM refinement.",
      keyDecisions: [
        "Trained a custom 6-class YOLOv11 model (640x640 ONNX) via Roboflow for bbox, checkbox, image, input_label, table, and text.",
        "Built two-pass spatial clustering and pixel-tightening contour refinement to associate checkboxes, labels, and tables.",
        "Added an OpenRouter / GPT-4o-mini refinement loop with two-way JSON binding and PostgreSQL persistence.",
      ],
      result:
        "Achieved 97% checkbox detection, 100% image detection, 88% table accuracy, and 87% bbox accuracy on unseen test layouts, backed by a 116-page thesis and 250+ property-based tests.",
      repoUrl: "{{FORMMATE_REPO_URL}}",
      thesisUrl: "/FormMate_FYP_Thesis.pdf",
    },
    {
      slug: "academic-headhunter",
      index: "02",
      title: "Academic HeadHunter",
      subtitle: "Agentic Professor Outreach Platform",
      outcome: "Parses a candidate CV, retrieves Semantic Scholar papers, and drafts sub-150-word outreach with human-in-the-loop review.",
      role: "Creator & AI Engineer",
      year: "2026",
      period: "Mar 2026 – Apr 2026",
      status: "Live",
      stack: ["Agentic AI", "Groq LLM", "Semantic Scholar API", "Python", "Brevo API"],
      metrics: [
        { label: "Draft Conciseness", value: "<150w" },
        { label: "Workflow Mode", value: "HITL" },
        { label: "Deployment", value: "Live" },
      ],
      problem:
        "Cold academic outreach often fails because emails are generic or hallucinate a professor's recent work.",
      whatIBuilt:
        "An agentic outreach system that parses a candidate's CV and research portfolio, queries the Semantic Scholar API for each professor's highest-impact recent publications, and generates tailored drafts via Groq LLM with human-in-the-loop approval before sending.",
      keyDecisions: [
        "Grounded every draft in retrieved Semantic Scholar citations and abstracts to prevent fabrication.",
        "Enforced a strict sub-150-word academic tone constraint in Groq LLM synthesis.",
        "Connected a modular draft, review, and dispatch pipeline to the Brevo API and a live web dashboard.",
      ],
      result:
        "Deployed live on Vercel with end-to-end CV-to-publication alignment and human-reviewed email dispatch.",
      demoUrl: "https://head-hunter-deployment.vercel.app/",
      repoUrl: "{{HEADHUNTER_REPO_URL}}",
    },
    {
      slug: "kisan-saathi",
      index: "03",
      title: "Kisan Saathi",
      subtitle: "Agri-Tech Vision & LLM Advisor",
      outcome: "Pairs plant disease image classification with a Gemini 1.5 Flash advisory chat over Node.js REST APIs.",
      role: "Full-Stack & ML Engineer",
      year: "2025",
      period: "2025",
      status: "Live",
      stack: ["React", "Node.js", "Gemini 1.5 Flash", "Computer Vision", "REST API"],
      metrics: [
        { label: "Core Engine", value: "Gemini 1.5" },
        { label: "Vision Mode", value: "Disease CV" },
        { label: "Status", value: "Live Demo" },
      ],
      problem:
        "Smallholder farmers need fast crop-health diagnostics from field photos without waiting for in-person agronomy visits.",
      whatIBuilt:
        "A web application pairing a Gemini 1.5 Flash conversational advisor with an image-based plant disease classifier served over Node.js REST APIs.",
      keyDecisions: [
        "Separated vision classification and conversational advisory into clean Node.js REST endpoints.",
        "Designed the Gemini 1.5 Flash prompt flow for multilingual-ready local farming guidance.",
      ],
      result:
        "Deployed live on Vercel, delivering real-time leaf and crop disease classification from uploaded field photos.",
      demoUrl: "https://eco-farm-tech-one.vercel.app/demo",
      repoUrl: "{{KISAN_SAATHI_REPO_URL}}",
    },
    {
      slug: "pneumonia-detector",
      index: "04",
      title: "Pneumonia Detector",
      subtitle: "Clinical Chest X-Ray CNN Classifier",
      outcome: "92.0% validation accuracy on pediatric chest X-ray scans using PyTorch and a Flask REST API.",
      role: "ML Fellow (Bytewise)",
      year: "2024",
      period: "Jun 2024 – Sep 2024",
      status: "Research",
      stack: ["Python", "PyTorch", "CNN", "Flask", "Medical Imaging"],
      metrics: [
        { label: "Test Accuracy", value: "92.0%" },
        { label: "Framework", value: "PyTorch" },
        { label: "Serving", value: "Flask API" },
      ],
      problem:
        "Pediatric chest X-ray datasets suffer from severe class imbalance between healthy and pneumonia scans.",
      whatIBuilt:
        "A PyTorch CNN classifier developed during the Bytewise ML Fellowship, paired with targeted class-imbalance augmentation and a Flask REST API returning prediction confidence scores.",
      keyDecisions: [
        "Built a custom data augmentation pipeline to counter healthy vs. pneumonia class skew.",
        "Served inference through a lightweight Flask API for millisecond response times.",
      ],
      result:
        "Reached 92% validation accuracy on clinical chest X-ray datasets with real-time confidence scoring.",
      repoUrl: "https://github.com/sarmad259/Pneumonia-Detector-Using-CNN",
    },
    {
      slug: "previso",
      index: "05",
      title: "Previso",
      subtitle: "Automated ML & Data Workbench",
      outcome: "3-in-1 Streamlit workspace for automated cleaning, exploratory plots, and multi-model benchmarking.",
      role: "Co-Creator (with Ubaid ur Rehman)",
      year: "2024",
      period: "Jan 2024 – Apr 2024",
      status: "In Production",
      stack: ["Python", "Streamlit", "Machine Learning", "Data Visualization", "Scikit-learn"],
      metrics: [
        { label: "Pipeline Stages", value: "3-in-1" },
        { label: "Runtime", value: "Streamlit" },
        { label: "Contributors", value: "2" },
      ],
      problem:
        "Repeating boilerplate preprocessing, plotting, and baseline model comparisons slows down tabular ML iteration.",
      whatIBuilt:
        "An interactive Streamlit workbench built with Ubaid ur Rehman. Users upload raw datasets for automated missing-value imputation, encoding, outlier inspection, visualizations, and side-by-side model benchmarking.",
      keyDecisions: [
        "Unified cleaning, feature scaling, and categorical encoding into one-click pipelines.",
        "Added interactive distribution plots, correlation heatmaps, and feature importance diagnostics.",
      ],
      result:
        "Enables side-by-side Scikit-learn model training with instant validation metrics and exportable artifacts.",
      repoUrl: "https://github.com/M-Sarmad-Khan/ML-Project",
    },
  ] as Project[],
  contact: {
    line: "Available for AI engineering roles, vision and LLM research collaborations, and applied ML projects.",
  },
  achievements: [
    {
      category: "Competition & Ranking",
      items: [
        "1st Place — KPITB Digital Payment Challenge (2025): Led development of a fintech AI solution competing across Khyber Pakhtunkhwa.",
        "Finalist — NICAT Hackathon (2025): Created AgriPredict, an AI-based agricultural advisory tool.",
        "Trillet AI",
      ],
    },
    {
      category: "Leadership & Events",
      items: [
        "Zindigi Prize Management Team",
        "Co-Lead — Matrix Pakistan",
        "Core Team — ACM",
      ],
    },
    {
      category: "Certifications",
      items: [
        "Basics of Robotics — Siemens (Jul 2026 · ID: A3V9NNH8DKMJ)",
        "Introduction to Agent Skills — Anthropic (Jun 2026 · ID: qpifs4opuv4c)",
        "Google AI Essentials — Google (Jun 2024 · ID: WWQ7ZHDQJFX3)",
        "Bytewise Fellowship Batch 3 — United Latino Students Association (May 2024 · ID: 8e2925e5-db4f-4701-beb9-dab7b960c851)",
        "Generative AI for Everyone — DeepLearning.AI (Nov 2023 · ID: FE5ZKTVQLDTN)",
      ],
    },
    {
      category: "Hobbies & Interests",
      items: ["Gardening", "Cooking", "Video Gaming", "Voice Acting (Learning)"],
    },
  ],
};
