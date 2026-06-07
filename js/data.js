const PORTFOLIO = {
  name: "Ramansh",
  shortName: "RAMANSH",
  splashName: "RAMANSH",
  location: "Haryana, India",
  email: "kramanshh02@gmail.com",
  phone: "+91-8168352685",
  linkedin: "https://www.linkedin.com/in/ramanshh17/",
  github: "https://github.com/ramanshkaushik",

  summary:
    "Final-year B.Tech CSE student at Lovely Professional University specializing in Data Science and Machine Learning. Author of a peer-reviewed research paper accepted at SASIGD 2026. Builds production-style ML systems end-to-end — multimodal deep learning, RAG pipelines with LLMs, and Flask REST API backends.",

  profiles: {
    recruiter: {
      label: "Recruiter",
      color: "#45b7e8",
      tagline: "Production-ready ML · RAG pipelines · Research-backed insights",
      heroImage: "https://picsum.photos/seed/workexperience/1920/1080",
      heroGif: "assets/gifs/heroes/recruiter.gif",
      heroGifUrl:
        "https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExOTZ5eWwwbjRpdWM1amxyd3VueHhteTVzajVjeGZtZGJ1dDc4MXMyNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9dg/16u7Ifl2T4zYfQ932F/giphy.gif",
      topPicks: [
        "experience",
        "skills",
        "certifications",
        "education",
        "publications",
        "contact",
      ],
      continueWatching: [
        "projects",
        "certifications",
        "experience",
        "publications",
        "contact",
      ],
    },
    developer: {
      label: "Developer",
      color: "#808080",
      tagline: "PyTorch · RAG · Flask APIs · Multimodal AI systems",
      heroImage: "https://picsum.photos/seed/coding/1920/1080",
      heroGif: "assets/gifs/heroes/developer.gif",
      heroGifUrl:
        "https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExNGNidDl5emZpejY2eGFxa2I4NW0zZGNpbWRlbnBrZ3N2dWhhbzM1MyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/TFPdmm3rdzeZ0kP3zG/giphy.gif",
      topPicks: [
        "projects",
        "skills",
        "experience",
        "certifications",
        "publications",
        "contact",
      ],
      continueWatching: [
        "skills",
        "projects",
        "certifications",
        "experience",
        "contact",
      ],
    },
    adventurer: {
      label: "Adventurer",
      color: "#e8a317",
      tagline: "Exploring AI frontiers · Research · Virtual simulations",
      heroImage: "https://picsum.photos/seed/innovation/1920/1080",
      heroGif: "assets/gifs/heroes/adventurer.gif",
      heroGifUrl:
        "https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExbmxib24ycWo2cjlmazh0NGV5NTZ2Mzd2YWY0M2tvam9oYXBwYW1ocCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ERKMnDK6tkzJe8YVa3/giphy-downsized-large.gif",
      topPicks: [
        "projects",
        "certifications",
        "publications",
        "education",
        "skills",
        "contact",
      ],
      continueWatching: [
        "experience",
        "certifications",
        "projects",
        "publications",
        "contact",
      ],
    },
    stalker: {
      label: "Stalker",
      color: "#e50914",
      tagline: "Here's everything you wanted to know — no hiding.",
      heroImage: "https://picsum.photos/seed/networking/1920/1080",
      heroGif: "assets/gifs/heroes/stalker.gif",
      heroGifUrl:
        "https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExc28yMjMyZmJ6eWtxbmNwdDV6cXk4dWZmcjFhZms2cXBjN2h5ZDJjeSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/QjZXUBUr89CkiWLPjL/giphy.gif",
      topPicks: [
        "contact",
        "experience",
        "projects",
        "certifications",
        "skills",
        "education",
      ],
      continueWatching: [
        "publications",
        "certifications",
        "projects",
        "experience",
        "contact",
      ],
    },
  },

  sections: {
    skills: {
      title: "Skills",
      image: "https://picsum.photos/seed/skills/800/450",
      categories: [
        {
          name: "Languages",
          items: ["Python", "Java", "JavaScript", "ReactJS", "SQL"],
        },
        {
          name: "ML & Deep Learning",
          items: [
            "TensorFlow",
            "PyTorch",
            "Scikit-learn",
            "CNNs",
            "CLIP",
            "ViT",
            "SciBERT",
            "Ensemble Methods",
          ],
        },
        {
          name: "NLP & Generative AI",
          items: [
            "RAG",
            "FAISS",
            "Sentence-Transformers",
            "FLAN-T5",
            "SHAP",
            "LIME",
            "Prompt Engineering",
            "LLM APIs",
          ],
        },
        {
          name: "Backend & APIs",
          items: ["Flask REST API", "FastAPI", "MySQL", "Backend Development"],
        },
        {
          name: "Data & Tools",
          items: [
            "Pandas",
            "NumPy",
            "Matplotlib",
            "Power BI",
            "Git",
            "Jupyter",
            "Google Colab",
            "VS Code",
          ],
        },
      ],
    },
    projects: {
      title: "Projects",
      image: "https://picsum.photos/seed/projects/800/450",
      items: [
        {
          name: "Multimodal Scientific Insight Framework (AIMMF)",
          date: "Jan 2025 – Apr 2025",
          tech: [
            "SciBERT",
            "CLIP",
            "PyTorch",
            "FAISS",
            "FLAN-T5",
            "Flask",
            "SHAP",
          ],
          details: [
            "Architected a multimodal AI system integrating SciBERT (text), CLIP ViT-B/32 (images), and a custom MLP+Attention encoder (tabular data) into a shared 512-dim embedding space.",
            "Designed Cross-Modal Attention (8 heads) and Gated Fusion for dynamic per-modality weighting; classified inputs across ArXiv scientific domains.",
            "Integrated FAISS IVF retrieval over 1.7M ArXiv papers and FLAN-T5 for RAG-based insight generation with SHAP + LIME explainability via Flask REST API.",
          ],
        },
        {
          name: "BCG Gen AI Financial Chatbot (Virtual Simulation)",
          date: "Oct 2025",
          tech: ["Python", "Pandas", "GenAI APIs"],
          details: [
            "Built an AI-powered financial chatbot parsing 10-K/10-Q reports with rule-based logic to deliver structured investment insights.",
            "Utilized Pandas and GenAI APIs for data processing and insight generation.",
          ],
        },
        {
          name: "Data Analytics Virtual Simulations — Deloitte & TATA iQ",
          date: "Sep 2025",
          tech: ["Tableau", "Excel", "GenAI", "EDA"],
          details: [
            "Performed forensic data analysis for Deloitte, built a Tableau dashboard, and drew business conclusions via Excel-based data classification.",
            "Conducted EDA with GenAI tools for TATA iQ to assess delinquency risk and designed an agentic AI-driven collections strategy.",
          ],
        },
      ],
    },
    certifications: {
      title: "Certifications",
      image: "https://picsum.photos/seed/certifications/800/450",
      items: [
        {
          name: "McKinsey.org Forward Program",
          issuer: "McKinsey & Company",
          date: "Dec 2025",
          image: "assets/certs/cert-mckinsey.png",
        },
        {
          name: "Machine Learning I",
          issuer: "Columbia University",
          date: "Sep 2025",
          image: "assets/certs/cert-columbia.png",
        },
        {
          name: "OCI 2025 Certified AI Foundations Associate",
          issuer: "Oracle University",
          date: "Sep 2025",
          image: "assets/certs/cert-oracle.png",
        },
        {
          name: "Career Essentials in Generative AI",
          issuer: "Microsoft & LinkedIn Learning",
          date: "Sep 2025",
          image: "assets/certs/cert-linkedin-genai.png",
        },
        {
          name: "Data Analytics Job Simulation",
          issuer: "Deloitte & Forage",
          date: "Sep 2025",
          image: "assets/certs/cert-deloitte.png",
        },
        {
          name: "GenAI Job Simulation",
          issuer: "BCG X & Forage",
          date: "Oct 2025",
          image: "assets/certs/cert-bcg-genai.png",
        },
        {
          name: "GenAI Powered Data Analytics Job Simulation",
          issuer: "TATA & Forage",
          date: "Sep 2025",
          image: "assets/certs/cert-tata-genai.png",
        },
        {
          name: "Machine Learning Internship",
          issuer: "Uptricks Services Pvt. Ltd.",
          date: "Oct – Dec 2025",
          image: "assets/certs/cert-uptricks.png",
        },
        {
          name: "One Million Prompter",
          issuer: "Dubai Centre for Artificial Intelligence",
          date: "Jul 2025",
          image: "assets/certs/cert-dubai.png",
        },
        {
          name: "Artificial Intelligence Fundamentals",
          issuer: "IBM",
          date: "Apr 2025",
          image: "assets/certs/cert-ibm.png",
        },
      ],
    },
    experience: {
      title: "Experience",
      image: "https://picsum.photos/seed/workexperience/800/450",
      items: [
        {
          role: "Machine Learning Intern",
          company: "Uptricks Services Pvt. Ltd.",
          date: "Oct 2025 – Dec 2025",
          details: [
            "Implemented feature engineering techniques enhancing model performance, resulting in a 20% increase in predictive accuracy on unseen datasets.",
            "Visualized trends and insights to support financial decision-making.",
            "Built a time series forecasting model to predict gold prices using ARIMA, LSTM, and regression models.",
          ],
        },
        {
          role: "GenAI Financial Chatbot (Virtual Simulation)",
          company: "BCG X",
          date: "Oct 2025",
          details: [
            "Built an AI-powered financial chatbot parsing 10-K/10-Q reports with rule-based logic for structured investment insights.",
            "Data extraction, initial analysis, and developing an AI-powered financial chatbot.",
          ],
        },
        {
          role: "Data Analytics Virtual Simulations",
          company: "Deloitte Australia & TATA iQ",
          date: "Sep 2025",
          details: [
            "Performed forensic data analysis for Deloitte, built a Tableau dashboard, and drew business conclusions via Excel-based data classification.",
            "Conducted EDA with GenAI tools for TATA iQ; designed an agentic AI-driven collections strategy with ethical AI frameworks.",
          ],
        },
      ],
    },
    publications: {
      title: "Publications",
      image: "https://picsum.photos/seed/books/800/450",
      items: [
        {
          title:
            "A Multimodal Deep Learning Framework for Scientific Insight Generation Using Transformer-Based NLP and ViT",
          authors: "Ramansh, Sulaksh Malan, Apoorav Verma, Aman Kumar",
          venue:
            "Accepted at 2026 International Conference on Sustainable AI for Social Impact and Global Development (SASIGD), CBIT Hyderabad. Acceptance ID-1957.",
          badges: ["Peer-Reviewed", "SASIGD 2026", "Accepted"],
        },
      ],
    },
    education: {
      title: "Education",
      image: "https://picsum.photos/seed/planning/800/450",
      items: [
        {
          school: "Lovely Professional University",
          degree: "B.Tech CSE (Data Science & ML)",
          date: "Aug 2022 – Jun 2026",
          location: "Jalandhar, Punjab",
        },
        {
          school: "Scholar Rosary Senior Sec. School",
          degree: "Senior Secondary (12th)",
          date: "May 2022",
          location: "Rohtak, Haryana",
        },
      ],
    },
    contact: {
      title: "Contact Me",
      image: "https://picsum.photos/seed/contact/800/450",
    },
  },
};
