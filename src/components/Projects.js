import ProjectCard from './ProjectCard';

// This is your content database. Add/Edit projects here.
const projectData = [
  {
    title: "FastTalk - Real-time Speech AI",
    description: "A high-performance speech-to-speech pipeline (STT -> LLM -> TTS) built for real-time interaction. Currently leading the TTS module development, integrating and benchmarking open-source tools like Orpheus, Piper, and Kokoro to achieve sub-second latency.",
    techStack: ["Python", "Kokoro / Piper", "LLMs", "Real-time Processing"],
    githubLink: "https://github.com/yourusername/fasttalk", // Update this!
  },
  {
    title: "InsightCV - AI Resume Reviewer",
    description: "A fully local resume analysis tool. It extracts text from PDF/DOCX and uses a local LLaMA 3.2 model via Ollama to provide intelligent feedback offline, ensuring total data privacy.",
    techStack: ["Python", "Streamlit", "LLaMA 3.2", "Ollama", "PyMuPDF"],
    githubLink: "https://github.com/yourusername/insightcv", // Replace with actual link
  },
  {
    title: "Secure Local LLM API",
    description: "A secure FastAPI wrapper converting local LLMs into REST endpoints with API key authentication and rate limiting. Allows interaction with powerful models without third-party dependencies.",
    techStack: ["FastAPI", "Python", "Ollama", "Security"],
    githubLink: "https://github.com/yourusername/secure-llm-api",
  },
  {
    title: "RebootHub - IT Gear Marketplace",
    description: "Full-stack web app for buying/selling second-hand IT gear. Features user authentication, real-time listings, and chat functionality.",
    techStack: ["React", "Django", "SQL Server", "Tailwind"],
    githubLink: "https://github.com/yourusername/reboothub",
  },
  {
    title: "Heart Disease Prediction",
    description: "Machine Learning model trained on Kaggle datasets to predict heart disease risk. Validated using SVM, KNN, and Decision Trees with high accuracy metrics.",
    techStack: ["Python", "Scikit-learn", "Jupyter", "Pandas"],
    githubLink: "https://github.com/yourusername/heart-disease-ml",
  },
  {
    title: "Blood Bank Management System",
    description: "A web portal connecting donors with hospitals. Features email notifications, ID-based access, and donor registration to minimize manual data entry.",
    techStack: [".NET MVC", "C#", "SQL Server", "Bootstrap"],
    githubLink: "https://github.com/yourusername/blood-bank",
  },
  {
    title: "Local LLM Chatbot (Django)",
    description: "A secure, fully local AI chatbot interface powered by Llama 3.2 and Django 5.x. Provides a ChatGPT-like experience running entirely on your own hardware.",
    techStack: ["Django 5", "Python", "Ollama", "Vanilla JS"],
    githubLink: "https://github.com/yourusername/django-chatbot",
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-4 text-xl text-gray-500">
            Showcasing my work in Full Stack Development and Local AI.
          </p>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectData.map((project, index) => (
            // We pass the entire 'project' object to the ProjectCard component
            <ProjectCard key={index} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
}