import type { ConceptSeed } from "./seed";

function orientation(
  slug: string,
  title: string,
  cardLabel: string,
  oneLiner: string,
  objectives: string[],
  learn: string
): ConceptSeed {
  return {
    slug,
    title,
    cardLabel,
    oneLiner,
    estimatedMinutes: 4,
    realWorldExamples: [],
    tags: ["orientation"],
    explanations: [
      {
        depth: "SIMPLE",
        content: `### Learning objectives\n\n${objectives.map((o) => `- ${o}`).join("\n")}\n\n### Learn\n\n${learn}`,
      },
    ],
  };
}

export const orientationLessons: ConceptSeed[] = [
  orientation(
    "welcome-to-ascend", "Welcome to Ascend", "Welcome",
    "Your complete learning companion for becoming an AI Engineer.",
    ["Understand what Ascend is.", "Know what you'll learn.", "Get excited about your AI journey."],
    `Welcome to Ascend, your complete learning companion for becoming an AI Engineer.

Instead of jumping between random tutorials, Ascend provides a structured roadmap that takes you from beginner to industry-ready through lessons, projects, and progress tracking.

Your journey starts here.`
  ),
  orientation(
    "how-to-use-ascend", "How to Use Ascend", "Using Ascend",
    "Find your way around, and see how your progress is tracked.",
    ["Navigate the platform confidently.", "Understand each major section.", "Learn how progress is tracked."],
    `Ascend is designed to make learning simple.

- **Dashboard:** see what to do next.
- **Learn:** study the modules.
- **Projects:** build real applications.
- **Roadmap:** get a study path that fits your goal.

When you finish a lesson, press **Mark as complete**. Your progress, XP and daily streak update automatically.`
  ),
  orientation(
    "how-ai-learning-works", "How AI Learning Works", "How to Learn AI",
    "Learn, practice, build, repeat.",
    ["Understand the best way to learn AI.", "Avoid common beginner mistakes."],
    `Learning AI isn't about watching endless videos. The best way to learn is:

**Learn → Practice → Build → Repeat**

Focus on understanding concepts, applying them through projects, and staying consistent.

Small daily progress beats long, irregular study sessions.`
  ),
  orientation(
    "ai-engineer-roadmap", "The AI Engineer Roadmap", "The Roadmap",
    "The complete path, and what comes after each module.",
    ["Understand the complete learning path.", "Know what comes after each module."],
    `Your journey follows a structured roadmap:

1. Computer Fundamentals
2. Python Programming
3. Git & GitHub
4. Databases & SQL
5. Mathematics for AI
6. Data Analysis
7. Machine Learning
8. Deep Learning
9. Computer Vision
10. Natural Language Processing
11. Generative AI & LLMs
12. AI Agents
13. Web Development for AI
14. Backend Development
15. Deployment & MLOps

After that come AI tools, capstone projects, career development, interview preparation, and what lies beyond AI engineering.

The modules build on each other, so following the roadmap in order works best. Every module is open, so you can also jump ahead to something you're curious about.`
  ),
  orientation(
    "setting-goals", "Setting Goals", "Setting Goals",
    "Decide what you want, and build a routine you can keep.",
    ["Set clear learning goals.", "Build a sustainable study routine."],
    `Before you begin, decide what you want to achieve. For example:

- Get an AI internship.
- Build AI applications.
- Start freelancing.
- Become an AI Engineer.

Choose a realistic daily study time and stay consistent.`
  ),
  orientation(
    "setting-up-your-workspace", "Setting Up Your Workspace", "Your Workspace",
    "The tools you'll use throughout the course.",
    ["Prepare your computer for learning.", "Know which tools you'll install."],
    `Throughout this course, you'll use professional development tools including:

- Python
- VS Code
- Git
- GitHub
- Chrome
- Terminal
- Jupyter Notebook (later)
- Docker (later)

Don't worry if you're unfamiliar with these. They'll be introduced step by step.

**Next up:** Computer Fundamentals.`
  ),
];
