export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Portfolio {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  email: string;
  projects: Project[];
  skills: SkillGroup[];
}

export const portfolio: Portfolio = {
  name: "Your Name",
  role: "Frontend Developer",
  tagline: "I build fast, accessible interfaces that are easy to use and easy to maintain.",
  bio: "Write two or three sentences about your background, what you focus on, and what you are looking for next.",
  email: "you@example.com",
  projects: [
    {
      id: "task-board",
      title: "Task Board",
      description: "A drag-and-drop kanban app with real-time sync and offline support.",
      techStack: ["React", "TypeScript", "Tailwind CSS"],
      githubUrl: "https://github.com/your-username/task-board",
      liveUrl: "https://task-board.example.com",
    },
    {
      id: "weather-dash",
      title: "Weather Dashboard",
      description: "Search any city and see a 7-day forecast with hourly charts.",
      techStack: ["React", "Vite", "REST API"],
      githubUrl: "https://github.com/your-username/weather-dash",
      liveUrl: "https://weather-dash.example.com",
    },
    {
      id: "expense-tracker",
      title: "Expense Tracker",
      description: "Track spending by category and export monthly reports as CSV.",
      techStack: ["TypeScript", "Node.js", "PostgreSQL"],
      githubUrl: "https://github.com/your-username/expense-tracker",
      liveUrl: "https://expense-tracker.example.com",
    },
  ],
  skills: [
    { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Vite"] },
    { category: "Backend", items: ["Node.js", "Express", "PostgreSQL"] },
    { category: "Tools", items: ["Git", "Docker", "Figma"] },
  ],
};
