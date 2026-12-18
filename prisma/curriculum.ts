// The course outline: modules > sections > entries, in study order.
// This file decides WHERE every lesson sits. Lesson text lives in seed.ts and
// lessons-*.ts and lessons/*.md, or is written in /admin.
//
//   "Some topic"                planned lesson, shown as "Coming soon" until written
//   lesson("slug")              a written lesson
//   project("Title", "slug"?)   a module project; the slug links to /projects/<slug>

export type Entry =
  | string
  | { type: "lesson"; slug: string }
  | { type: "project"; title: string; projectSlug?: string };

export type Section = { title: string; entries: Entry[] };

export type Module = {
  slug: string;
  title: string;
  description: string;
  badgeTitle?: string;
  completionXp?: number;
  sections: Section[];
};

const lesson = (slug: string): Entry => ({ type: "lesson", slug });
const project = (title: string, projectSlug?: string): Entry => ({ type: "project", title, projectSlug });
const section = (title: string, ...entries: Entry[]): Section => ({ title, entries });

// Array position is the module number (0-20).
export const modules: Module[] = [
  {
    slug: "orientation",
    title: "Orientation",
    description: "How Ascend works, how you'll learn, and the road ahead.",
    badgeTitle: "Orientation Badge",
    completionXp: 50,
    sections: [
      section("",
        lesson("welcome-to-ascend"), lesson("how-to-use-ascend"), lesson("how-ai-learning-works"),
        lesson("ai-engineer-roadmap"), lesson("setting-goals"), lesson("setting-up-your-workspace")),
    ],
  },
  {
    slug: "computer-fundamentals",
    title: "Computer Fundamentals",
    description: "How computers, files, the internet and the command line work, and a ready-to-code setup.",
    sections: [
      section("Introduction to Computers", lesson("what-is-a-computer"), lesson("history-of-computers"), lesson("types-of-computers"), lesson("characteristics-of-computers")),
      section("Computer Components", lesson("hardware-vs-software"), lesson("input-devices"), lesson("output-devices"), lesson("cpu"), lesson("ram-vs-rom"), lesson("storage-devices")),
      section("Operating Systems", lesson("what-is-an-operating-system"), lesson("types-of-operating-systems"), lesson("windows-basics"), lesson("linux-basics"), lesson("macos-overview")),
      section("Files & File Systems", lesson("files-and-folders"), lesson("file-extensions"), lesson("directory-structure"), lesson("file-compression")),
      section("Internet Basics", lesson("what-is-the-internet"), lesson("browser-vs-search-engine"), lesson("http-vs-https"), lesson("ip-address"), lesson("dns"), lesson("cloud-computing-basics")),
      section("Binary & Number Systems", lesson("binary-numbers"), lesson("number-systems"), lesson("bits-and-bytes"), lesson("ascii-and-unicode")),
      section("Command Line", lesson("introduction-to-terminal"), lesson("basic-commands"), lesson("file-navigation"), lesson("creating-and-managing-files"), lesson("command-line-shortcuts")),
      section("Development Environment", lesson("installing-python"), lesson("installing-vs-code"), lesson("installing-git"), lesson("creating-github-account"), lesson("installing-extensions"), lesson("first-python-program")),
      section("Module Project", project("Set Up Your Complete Developer Workspace", "developer-workspace")),
    ],
  },
  {
    slug: "python-programming",
    title: "Python Programming",
    description: "The language AI runs on, from your first variable to object-oriented programs.",
    sections: [
      section("Python Basics", lesson("python-basics"), lesson("introduction-to-python"), lesson("running-python"), lesson("variables"), lesson("data-types"), lesson("type-conversion"), lesson("input-and-output")),
      section("Operators & Decision Making", lesson("arithmetic-operators"), lesson("comparison-operators"), lesson("logical-operators"), lesson("assignment-operators"), lesson("identity-operators"), lesson("membership-operators"), lesson("operator-precedence"), lesson("if-statement"), lesson("if-else"), lesson("nested-if"), lesson("match-case"), project("Smart Grade Calculator", "smart-grade-calculator")),
      section("Loops", lesson("while-loop"), lesson("for-loop"), lesson("range"), lesson("nested-loops"), lesson("break"), lesson("continue"), lesson("pass"), project("Number Guessing Game", "number-guessing-game")),
      section("Strings", lesson("strings"), lesson("string-indexing"), lesson("slicing"), lesson("string-methods"), lesson("escape-characters"), lesson("string-formatting"), lesson("f-strings"), project("Password Generator", "password-generator")),
      section("Collections", lesson("python-data-structures"), lesson("lists"), lesson("tuples"), lesson("sets"), lesson("dictionaries"), lesson("list-comprehension"), project("Contact Book", "contact-book")),
      section("Functions", lesson("python-functions"), lesson("parameters"), lesson("return-statement"), lesson("default-arguments"), lesson("keyword-arguments"), lesson("args-and-kwargs"), lesson("lambda-functions"), lesson("recursion"), lesson("variable-scope"), project("Calculator App", "calculator-app")),
      section("File Handling", lesson("reading-files"), lesson("writing-files"), lesson("appending-files"), lesson("csv-files"), lesson("json-basics"), project("Notes App", "notes-app")),
      section("Exception Handling", lesson("python-errors"), lesson("try-statement"), lesson("except-statement"), lesson("try-else"), lesson("finally-statement"), lesson("raise-statement"), lesson("custom-exceptions")),
      section("Modules & Packages", lesson("python-import"), lesson("built-in-modules"), lesson("creating-modules"), lesson("pip"), lesson("virtual-environment")),
      section("Object-Oriented Programming", lesson("python-classes"), lesson("python-objects"), lesson("constructors"), lesson("python-methods"), lesson("inheritance"), lesson("polymorphism"), lesson("encapsulation"), lesson("abstraction")),
      section("Module Project", project("Student Management System", "student-management-system")),
    ],
  },
  {
    slug: "git-github",
    title: "Git & GitHub",
    description: "Save your work properly, share it, and build with other people.",
    sections: [
      section("Version Control", lesson("what-is-version-control"), lesson("why-git"), lesson("git-vs-github")),
      section("Git Basics", lesson("git-config"), lesson("git-repository"), lesson("git-init"), lesson("git-status"), lesson("git-add"), lesson("git-commit")),
      section("GitHub", lesson("creating-a-repository"), lesson("git-push"), lesson("git-pull"), lesson("git-clone"), lesson("git-fork")),
      section("Branching", lesson("git-branches"), lesson("git-merge"), lesson("pull-requests"), lesson("merge-conflicts")),
      section("Collaboration", lesson("github-issues"), lesson("github-readme"), lesson("github-pages"), lesson("open-source-basics")),
      section("Module Project", project("Publish Your First Project", "publish-your-first-project")),
    ],
  },
  {
    slug: "databases-sql",
    title: "Databases & SQL",
    description: "Store data well and ask it questions.",
    sections: [
      section("Database Basics", lesson("what-is-a-database"), lesson("types-of-databases"), lesson("sql-vs-nosql")),
      section("SQL Basics", lesson("creating-a-database"), lesson("sql-tables"), lesson("sql-data-types"), lesson("sql-constraints")),
      section("CRUD Operations", lesson("sql-insert"), lesson("sql-select"), lesson("sql-update"), lesson("sql-delete")),
      section("Advanced SQL", lesson("sql-where"), lesson("sql-order-by"), lesson("sql-group-by"), lesson("sql-having"), lesson("sql-limit")),
      section("Joins", lesson("inner-join"), lesson("left-join"), lesson("right-join"), lesson("full-join")),
      section("Functions", lesson("aggregate-functions"), lesson("sql-date-functions"), lesson("sql-string-functions")),
      section("Module Project", project("Library Management Database", "library-management-database")),
    ],
  },
  {
    slug: "mathematics-for-ai",
    title: "Mathematics for AI",
    description: "The intuition behind vectors, probability and gradients, and how they let models learn.",
    sections: [
      section("Basic Mathematics", lesson("arithmetic-for-ai"), lesson("percentages"), lesson("exponents"), lesson("logarithms")),
      section("Linear Algebra", lesson("scalars"), lesson("vectors-and-matrices"), lesson("matrix-operations")),
      section("Statistics", lesson("stats-essentials"), lesson("median"), lesson("mode"), lesson("standard-deviation")),
      section("Probability", lesson("probability-basics"), lesson("conditional-probability"), lesson("bayes-theorem")),
      section("Calculus (Conceptual)", lesson("maths-functions"), lesson("derivatives-and-gradients"), lesson("chain-rule")),
      section("Module Project", project("AI Math Toolkit", "ai-math-toolkit")),
    ],
  },
  {
    slug: "data-analysis",
    title: "Data Analysis",
    description: "Clean, explore and chart real data with Python.",
    sections: [
      section("", lesson("numpy-pandas"), lesson("data-cleaning"), lesson("data-visualization"), lesson("matplotlib"), lesson("plotly"), lesson("exploratory-data-analysis")),
      section("Module Project", project("Netflix Dataset Analysis", "netflix-dataset-analysis")),
    ],
  },
  {
    slug: "machine-learning",
    title: "Machine Learning",
    description: "The core algorithms behind most real-world AI, and how to tell if they're working.",
    sections: [
      section("Introduction to ML", lesson("what-is-ai"), lesson("ai-ml-dl"), lesson("data-and-features"), lesson("models-and-training")),
      section("ML Workflow", lesson("ml-workflow"), lesson("train-test-validation"), lesson("data-preprocessing")),
      section("Regression", lesson("linear-regression")),
      section("Classification", lesson("logistic-regression"), lesson("knn"), lesson("decision-trees"), lesson("random-forest")),
      section("Clustering", lesson("kmeans-clustering")),
      section("Model Evaluation", lesson("model-evaluation"), lesson("bias-variance")),
      section("Feature Engineering", lesson("feature-engineering"), lesson("pca")),
      section("Tools", lesson("scikit-learn")),
      section("Module Project", project("House Price Prediction", "house-price-predictor")),
    ],
  },
  {
    slug: "deep-learning",
    title: "Deep Learning",
    description: "How neural networks are built and trained.",
    sections: [
      section("Neural Network Basics", lesson("neural-networks"), lesson("perceptron"), lesson("activation-functions"), lesson("loss-functions"), lesson("backpropagation")),
      section("Frameworks", lesson("tensorflow"), lesson("keras")),
      section("Network Types", lesson("cnn"), lesson("rnn-lstm"), lesson("transfer-learning")),
      section("Module Project", project("Image Classifier", "image-classifier-cnn")),
    ],
  },
  {
    slug: "computer-vision",
    title: "Computer Vision",
    description: "Teaching machines to make sense of images and video.",
    sections: [
      section("Working with Images", lesson("cv-basics"), lesson("opencv"), lesson("image-processing"), lesson("data-augmentation")),
      section("Understanding Images", lesson("image-classification"), lesson("face-detection"), lesson("object-detection"), lesson("yolo"), lesson("image-segmentation"), lesson("ocr")),
      section("Module Project", project("Face Attendance System", "face-attendance-system")),
    ],
  },
  {
    slug: "natural-language-processing",
    title: "Natural Language Processing",
    description: "Teaching machines to make sense of language.",
    sections: [
      section("Working with Text", lesson("text-processing"), lesson("nlp-basics"), lesson("word-embeddings")),
      section("Language Tasks", lesson("sentiment-analysis"), lesson("named-entity-recognition")),
      section("Tools", lesson("spacy"), lesson("nltk")),
      section("Transformers", lesson("transformers-attention")),
      section("Module Project", project("AI Chatbot", "ai-chatbot")),
    ],
  },
  {
    slug: "generative-ai-llms",
    title: "Generative AI & LLMs",
    description: "Build with the large models everyone's talking about.",
    sections: [
      section("Understanding LLMs", lesson("llms-prompting"), lesson("prompt-engineering"), lesson("hallucinations-limitations")),
      section("APIs & Tools", lesson("openai-api"), lesson("gemini-api"), lesson("claude-api"), lesson("hugging-face"), lesson("langchain")),
      section("Retrieval", lesson("embeddings-vector-search"), lesson("vector-databases"), lesson("rag")),
      section("Going Further", lesson("fine-tuning-llms"), lesson("diffusion-models")),
      section("Module Project", project("PDF Chat Assistant", "rag-document-assistant")),
    ],
  },
  {
    slug: "ai-agents",
    title: "AI Agents",
    description: "AI that plans, uses tools and gets work done.",
    sections: [
      section("Agent Basics", lesson("ai-agents"), lesson("agentic-ai"), lesson("agent-memory"), lesson("agent-workflows"), lesson("mcp")),
      section("Frameworks", lesson("crewai"), lesson("langgraph"), lesson("autogen")),
      section("Module Project", project("Personal AI Assistant", "personal-ai-assistant")),
    ],
  },
  {
    slug: "web-development-for-ai",
    title: "Web Development for AI",
    description: "Build the screens people use to reach your AI.",
    sections: [
      section("", lesson("html"), lesson("css"), lesson("javascript"), lesson("react"), lesson("nextjs"), lesson("tailwind-css"), lesson("web-apis")),
      section("Module Project", project("AI Portfolio Website", "ai-portfolio-website")),
    ],
  },
  {
    slug: "backend-development",
    title: "Backend Development",
    description: "The servers, logins and APIs behind an AI product.",
    sections: [
      section("", lesson("fastapi"), lesson("flask"), lesson("rest-apis"), lesson("authentication"), lesson("backend-databases"), lesson("backend-deployment")),
      section("Module Project", project("AI Backend API", "ai-backend-api")),
    ],
  },
  {
    slug: "deployment-mlops",
    title: "Deployment & MLOps",
    description: "Put your AI online and keep it running well.",
    sections: [
      section("Deployment Tools", lesson("docker"), lesson("github-actions"), lesson("ci-cd"), lesson("cloud-basics")),
      section("Hosting", lesson("vercel"), lesson("netlify"), lesson("render"), lesson("railway"), lesson("hugging-face-spaces")),
      section("AI in Production", lesson("mlops-basics"), lesson("model-deployment"), lesson("model-monitoring"), lesson("ab-testing-models"), lesson("latency-cost")),
      section("Module Project", project("Deploy an AI Application", "deploy-an-ai-application")),
    ],
  },
  {
    slug: "ai-tools-productivity",
    title: "AI Tools & Productivity",
    description: "The everyday tools that make you faster.",
    sections: [
      section("", lesson("vs-code"), lesson("cursor"), lesson("claude-code"), lesson("gemini-cli"), lesson("github-copilot"), lesson("windsurf"), lesson("jupyter-notebook"), lesson("postman"), lesson("docker-desktop"), lesson("obsidian"), lesson("notion"), lesson("figma"), lesson("excalidraw")),
      section("Module Project", project("Build Your AI Workspace", "build-your-ai-workspace")),
    ],
  },
  {
    slug: "capstone-projects",
    title: "Capstone Projects",
    description: "Bigger builds that prove what you can do.",
    sections: [
      section("", project("AI Resume Analyzer", "ai-resume-analyzer"), project("AI Interview Assistant", "ai-interview-assistant"), project("RAG Chatbot", "rag-chatbot"), project("AI Voice Assistant", "ai-voice-assistant"), project("AI Image Generator", "ai-image-generator"), project("AI Research Assistant", "tool-calling-agent"), project("AI Email Assistant", "ai-email-assistant"), project("AI Finance Tracker", "ai-finance-tracker"), project("AI Study Planner", "ai-study-planner"), project("AI SaaS Product", "ai-saas-product")),
    ],
  },
  {
    slug: "career-development",
    title: "Career Development",
    description: "Turn your skills into work.",
    sections: [
      section("", lesson("building-a-portfolio"), lesson("github-profile"), lesson("linkedin-optimization"), lesson("resume-writing"), lesson("freelancing"), lesson("personal-branding"), lesson("networking"), lesson("open-source-contributions")),
    ],
  },
  {
    slug: "interview-preparation",
    title: "Interview Preparation",
    description: "Practise the questions you'll actually be asked.",
    sections: [
      section("", lesson("python-interview-questions"), lesson("sql-interview-questions"), lesson("machine-learning-interviews"), lesson("system-design-basics"), lesson("dsa-for-ai"), lesson("hr-interview-preparation"), lesson("mock-interviews")),
    ],
  },
  {
    slug: "beyond-ai-engineer",
    title: "Beyond AI Engineer",
    description: "Ethics, research, new frontiers, and where AI is used today.",
    sections: [
      section("New Frontiers", lesson("ai-research"), lesson("robotics-ai"), lesson("edge-ai"), lesson("reinforcement-learning"), lesson("multimodal-ai"), lesson("future-trends")),
      section("AI Ethics", lesson("bias-fairness"), lesson("ai-safety-alignment"), lesson("privacy-data-protection"), lesson("explainability"), lesson("ai-regulation")),
      section("AI in the Real World", lesson("ai-in-healthcare"), lesson("ai-in-finance"), lesson("ai-in-retail"), lesson("self-driving-cars"), lesson("ai-in-education")),
      section("Building a Business", lesson("ai-entrepreneurship"), lesson("building-ai-startups")),
    ],
  },
];

export const THEMES = ["ember", "forest", "gold", "slate", "clay"];

export function plannedSlug(moduleIndex: number, sectionTitle: string, title: string) {
  const s = (t: string) => t.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return ["m" + moduleIndex, s(sectionTitle), s(title)].filter(Boolean).join("-");
}
