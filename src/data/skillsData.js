export const skillsData = {
  frontend: {
    category: "Frontend",
    icon: "Code2",
    skills: [
      { name: "React", level: "advanced", years: 2 },
      { name: "JavaScript", level: "advanced", years: 3 },
      { name: "HTML5/CSS3", level: "advanced", years: 3 },
      { name: "Tailwind CSS", level: "advanced", years: 2 },
      { name: "Vite", level: "intermediate", years: 1 }
    ]
  },
  backend: {
    category: "Backend",
    icon: "Server",
    skills: [
      { name: "Django", level: "advanced", years: 2 },
      { name: "Django REST Framework", level: "advanced", years: 2 },
      { name: "JWT", level: "advanced", years: 1.5 },
      { name: "OAuth2", level: "intermediate", years: 1 }
    ]
  },
  database: {
    category: "Databases",
    icon: "Database",
    skills: [
      { name: "PostgreSQL", level: "advanced", years: 2 },
      { name: "MongoDB", level: "intermediate", years: 1 }
    ]
  },
  tools: {
    category: "Tools",
    icon: "Wrench",
    skills: [
      { name: "Git", level: "advanced", years: 3 },
      { name: "GitHub", level: "advanced", years: 3 },
      { name: "VS Code", level: "advanced", years: 3 },
      { name: "PyCharm", level: "intermediate", years: 2 }
    ]
  },
  ai: {
    category: "AI/ML",
    icon: "Brain",
    skills: [
      { name: "Random Forest", level: "intermediate", years: 1 },
      { name: "Linear Regression", level: "intermediate", years: 1 },
      { name: "Pandas", level: "intermediate", years: 1 },
      { name: "NumPy", level: "intermediate", years: 1 },
      { name: "Matplotlib", level: "intermediate", years: 1 }
    ]
  }
}

// Flattened array for grid display
export const flattenedSkills = [
  { name: "React", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Django", category: "Backend" },
  { name: "DRF", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "JWT", category: "Backend" },
  { name: "OAuth2", category: "Backend" },
  { name: "Git", category: "Tools" },
  { name: "Random Forest", category: "AI" },
  { name: "Linear Regression", category: "AI" }
]