export default function Experience() {
  const experiences = [
    {
      id: 0,
      // Updated Title to reflect both capabilities
      role: "AI & Full Stack Developer Intern", 
      company: "TrustYou Family AB",
      duration: "Aug 2025 - Present",
      location: "Stockholm, Sweden",
      description: [
        // Bullet 1: The "Money" feature (AI Pipeline)
        "Architected the AI-driven insight generation pipeline, transforming raw screen-time data into actionable behavioral insights for families.",
        // Bullet 2: The "Full Stack" work (Integration)
        "Developed full-stack features for the mobile application, ensuring seamless integration between the intelligence backend and the user interface.",
        // Bullet 3: The "Ethics/Privacy" aspect (Crucial for EU/Sweden)
        "Implemented privacy-preserving data processing workflows to derive analytics without invasive monitoring, aligning with ethical AI principles."
      ],
    },
    {
      id: 1, // Axis Communications (Still very important)
      role: "AI Team Lead (Industry Collaboration)",
      company: "Axis Communications",
      duration: "Aug 2024 - Present", // or June 2025 if finished
      location: "Linköping, Sweden",
      description: [
        "Leading the design of an end-to-end Agentic AI system for Situational Awareness Security using Model Context Protocol (MCP).",
        "Built a robust FastAPI microservice for agent orchestration, ensuring low-latency communication between Ollama (LLM) and data streams.",
        "Designed a RAG pipeline to retrieve system documentation, grounding agent responses in factual data."
      ],
    },
    {
      id: 2,
      role: "Programmer Analyst",
      company: "Cognizant Technology Solutions",
      duration: "Feb 2022 - Jun 2024",
      location: "Chennai, India",
      description: [
        "Worked as a Full Stack Developer focusing on the transportation and logistics sector.",
        "Configured and maintained scalable APIs using the .NET framework, optimizing data processing for high-volume inbound/outbound operations.",
        "Managed backend systems to efficiently process large volumes of healthcare data, ensuring 99.9% accuracy.",
        "Created comprehensive API documentation (Swagger) for internal teams and external partners, reducing integration time by 30%."
      ],
    },
    {
      id: 3,
      role: "Full Stack Developer Intern",
      company: "Cognizant Technology Solutions",
      duration: "Feb 2022 - Jul 2022",
      location: "Chennai, India",
      description: [
        "Led a team in designing and developing a Blood Bank Management System using ASP.NET MVC.",
        "Collaborated on project planning, task allocation, and code reviews to ensure timely delivery.",
        "Gained hands-on experience with modern web development tools and MVC architecture principles."
      ],
    },
    {
      id: 4,
      role: "Full Stack Developer Intern",
      company: "Conevo Technologies",
      duration: "Jun 2021 - Nov 2021",
      location: "Remote",
      description: [
        "Completed comprehensive training in frontend and backend web development.",
        "Designed and developed a Tour Booking Website using PHP and MySQL as a full-semester capstone project.",
        "Implemented secure user authentication, database integration, and responsive UI design."
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Work Experience
          </h2>
          <p className="mt-4 text-xl text-gray-500">
            My professional track record.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {experiences.map((exp) => (
            <div 
              key={exp.id} 
              className="bg-white rounded-xl shadow-md p-8 border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{exp.role}</h3>
                  <p className="text-lg font-medium text-blue-600">{exp.company}</p>
                </div>
                <div className="mt-2 md:mt-0 text-right">
                  <span className="inline-block bg-blue-50 text-blue-700 text-sm font-semibold px-3 py-1 rounded-full">
                    {exp.duration}
                  </span>
                  <p className="text-sm text-gray-500 mt-1">{exp.location}</p>
                </div>
              </div>

              {/* Bullet Points */}
              <ul className="list-disc list-outside ml-5 space-y-2 text-gray-600">
                {exp.description.map((point, index) => (
                  <li key={index} className="leading-relaxed">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}