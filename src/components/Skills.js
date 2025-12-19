// Data: This array holds all your skills content.
// Grouping them makes it easier for recruiters to scan.
const skills = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "JavaScript (ES6+)", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    category: "Backend",
    items: ["Python", "Django", "C# (.NET MVC)", "SQL Server", "FastAPI"],
  },
  {
    category: "AI & Machine Learning",
    items: ["LLaMA 3.2", "Ollama", "Python", "Scikit-learn", "OpenCV", "PyMuPDF"],
  },
  {
    category: "Tools & DevOps",
    items: ["Git", "GitHub", "VS Code", "Postman", "Docker"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Technical Skills
          </h2>
          <p className="mt-4 text-xl text-gray-500">
            A list of technologies I work with on a daily basis.
          </p>
        </div>

        {/* The Grid of Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* JAVASCRIPT MAPPING MAGIC:
             We loop through the 'skills' array. 
             For every 'skillGroup' (category), we create a div.
          */}
          {skills.map((skillGroup, index) => (
            <div 
              key={index} 
              className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              {/* Category Title (e.g., "Frontend") */}
              <h3 className="text-xl font-bold text-blue-600 mb-4">
                {skillGroup.category}
              </h3>

              {/* Inner List: The badges for specific skills */}
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((item, itemIndex) => (
                  <span 
                    key={itemIndex} 
                    className="bg-white text-gray-700 px-3 py-1 rounded-full text-sm font-medium border border-gray-200 shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}