export const projectsData = {
  flagship: {
    name: "BloodChain AI",
    tagline: "AI-Powered Healthcare Platform for Blood Demand Prediction",
    problem: {
      title: "The Challenge",
      description: "Blood demand is unpredictable. Blood inventory can expire. Donors are often unaware of shortages. Hospitals face allocation challenges that directly impact patient care and emergency response times.",
      painPoints: [
        "Unpredictable demand patterns",
        "Blood product expiration (limited shelf life)",
        "Donor unawareness of critical shortages",
        "Inefficient hospital allocation systems"
      ]
    },
    solution: {
      title: "The Solution",
      description: "Built an AI-powered healthcare platform that predicts blood demand, optimizes inventory allocation and proactively engages donors through intelligent notifications and real-time tracking.",
      keyFeatures: [
        "AI-driven demand forecasting",
        "Smart inventory optimization",
        "Real-time donor engagement",
        "Hospital allocation algorithms"
      ]
    },
    techStack: {
      frontend: ["React", "Vite", "Tailwind CSS"],
      backend: ["Django REST Framework", "JWT Authentication"],
      database: ["PostgreSQL"],
      ai: ["Random Forest", "Linear Regression", "Pandas", "NumPy", "Matplotlib"]
    },
    modules: [
      { name: "Users", description: "Authentication, profiles, role-based access" },
      { name: "Hospitals", description: "Registration, demand requests, inventory viewing" },
      { name: "Blood Banks", description: "Inventory management, distribution tracking" },
      { name: "Inventory", description: "Stock levels, expiration tracking, alerts" },
      { name: "Allocation", description: "AI-powered distribution optimization" },
      { name: "Donors", description: "Profiles, eligibility, notification system" }
    ],
    impact: [
      "Reduced blood wastage through predictive inventory",
      "Improved availability during critical shortages",
      "Enhanced emergency response times",
      "Optimized healthcare resource utilization"
    ],
    architecture: {
      dataFlow: "User → React Frontend → Django REST API → AI Model → PostgreSQL → Real-time Updates",
      aiWorkflow: "Historical Data → Feature Engineering → Random Forest/LR → Demand Prediction → Allocation Optimization"
    }
  },
  
  secondary: [
    {
      id: 1,
      name: "Feedback Software",
      description: "Enterprise feedback management system with analytics dashboard and role-based access control.",
      techStack: ["React", "Django", "PostgreSQL"],
      features: [
        "Secure JWT Authentication",
        "Multi-channel feedback submission",
        "Staff rating and review system",
        "Admin dashboard with analytics",
        "Real-time feedback tracking"
      ],
      image: "/feedback-project.jpg",
      github: "https://github.com/TechAhamed01/feedback-system",
      live: null
    }
  ],
  
  futureProject: {
    placeholder: true,
    name: "More Projects Coming Soon",
    description: "Currently building additional projects. Follow my GitHub for updates."
  }
}