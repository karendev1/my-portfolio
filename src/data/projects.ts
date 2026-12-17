import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "Algo Lens",
    description:
      "Interactive visual platform to explore algorithms step by step and understand their internal behavior.",
    longDescription:
      "Algo Lens is an interactive learning platform designed to help developers deeply understand algorithms by visualizing their execution in real time. Instead of focusing only on final code or theory, the platform shows how algorithms evolve step by step, making state changes, execution flow, and decision points explicit and easy to follow.",
    technologies: [
      "React",
      "TypeScript",
      "CSS Modules",
      "Algorithms",
      "Data Structures",
    ],
    githubUrl: "https://github.com/karendev1/AlgoLens",
    liveUrl: "https://algolens.karensantana.com/",
    image: "/algolens-demo.gif",
    context:
      "While studying algorithms, I noticed that most learning resources either present abstract theory or final implementations, but rarely explain how an algorithm progresses internally. This gap makes it harder for many developers to build strong intuition.",
    solution:
      "I built a React-based platform that visually demonstrates algorithms such as DFS, BFS, backtracking, and sorting. Each execution step highlights active elements, recursion depth, and key decision points, allowing users to follow the algorithm’s logic as it runs.",
    tradeoffs:
      "I chose to prioritize clarity, visual feedback, and learning experience over supporting a large number of algorithms. The platform is fully client-side, which simplifies the architecture and enables faster iteration on educational and visualization features.",
    learnings:
      "This project deepened my understanding of algorithms by translating abstract logic into visual models. I also improved my skills in state management, animation sequencing, and communicating complex algorithmic concepts in a clear and intuitive way.",
  },
  {
    id: "2",
    title: "Orbit Career Hub",
    description:
      "A private career command center that brings international job preparation into one thoughtful workflow: learn, practice, apply, interview, and reflect.",
    longDescription:
      "Preparing for an international career can scatter study plans, interview notes, company research, and follow-ups across too many tools. Orbit brings that work together in a calm, focused workspace. It connects a flexible study plan and spaced-repetition flashcards with a reusable interview question bank, a structured application pipeline, skill evidence, and progress reviews—so every session and next step supports the same goal.",
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "Express",
      "MongoDB",
      "Lucide",
      "Responsive CSS",
    ],
    githubUrl: "https://github.com/karendev1/Orbit-Career-Hub",
    liveUrl: "https://orbit-career-hub.karensantana.com/",
    image: "/orbit-career-hub/overview.svg",
    gallery: [
      {
        src: "/orbit-career-hub/study-plan.svg",
        alt: "Orbit's weekly study planner with a learning cycle, study streak, and topic progress",
        caption: "A study rhythm that makes room for practice, review, and rest.",
      },
      {
        src: "/orbit-career-hub/pipeline.svg",
        alt: "Orbit's application pipeline showing job stages, priorities, and follow-up dates",
        caption: "Every opportunity has a clear stage and a useful next action.",
      },
    ],
    context:
      "A global job search is a long-running project: learning technical topics, practicing interview answers, researching employers, and remembering follow-ups all compete for attention. Orbit was designed as a personal tool to make the whole process easier to see and sustain, rather than another isolated to-do list.",
    solution:
      "Orbit organizes the journey into connected areas: a weekly learning plan with flexible 4:2 or 5:1 cycles and Sunday rest; daily study sessions and spaced-repetition flashcards; notes linked to categories and topics; interview preparation with reusable questions and STAR answer drafts; and an application pipeline with customizable stages, follow-ups, and company records. Skills, projects, interview feedback, and study sessions can connect, while the dashboard and weekly review turn saved activity into practical next steps.",
    tradeoffs:
      "I chose a lightweight React and Vite client with an Express API and MongoDB so the project stays straightforward to run locally while supporting structured, durable records. The interface keeps each workflow in its own feature and uses shared forms and navigation to make a broad tool feel consistent. Orbit is currently a local-first personal application without authentication, so its API is deliberately bound to localhost rather than presented as a public service.",
    learnings:
      "Building Orbit strengthened my ability to model relationships across real workflows, keep client and API validation aligned, and evolve persisted data with versioned backups. It also taught me to treat privacy, recovery, accessibility, and honest progress metrics as part of product design—not cleanup work after the main features are finished.",
  },
];
