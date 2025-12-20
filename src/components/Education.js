export default function Education() {
  const educationData = [
    {
      id: 1,
      institution: "Linköping University",
      degree: "Master of Science in Computer Science",
      duration: "Aug 2024 - June 2026 (Expected)", // Adjust dates as needed
      location: "Linköping, Sweden",
      description: "Specializing in  Machine Learning/Artificial Intelligence and Software Development. Relevant coursework: Artificial Intelligence, Machine Learning, Advanced AI & ML, Advanced Web Programming, Distributed Systems."
    },
    {
      id: 2,
      institution: "Karunya Institute of Technology and Sciences", // Replace with your Bachelor's University
      degree: "Bachelor of Technology in Computer Science and Engineering ",
      duration: "2018 - 2022", // Replace with actual dates
      location: "Coimbatore, India", // Replace with actual location
      //description: "Graduated with First Class Distinction. Capstone project focused on Web Development and Database Management."
    }
  ];

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Education
          </h2>
          <p className="mt-4 text-xl text-gray-500">
            My academic journey and qualifications.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="max-w-3xl mx-auto">
          {educationData.map((item, index) => (
            <div key={item.id} className="relative pl-8 sm:pl-32 py-6 group">
              
              {/* Timeline Line (Vertical line on the left) */}
              <div className="flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-slate-200 sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3 after:absolute after:left-2 sm:after:left-0 after:w-2 after:h-2 after:bg-blue-600 after:border-4 after:box-content after:border-slate-50 after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1.5">
                
                {/* Duration (Left side on desktop, Top on mobile) */}
                <time className="sm:absolute left-0 translate-y-0.5 inline-flex items-center justify-center text-xs font-semibold uppercase w-20 h-6 mb-3 sm:mb-0 text-blue-600 bg-blue-100 rounded-full">
                  {item.duration.split(' - ')[0]} {/* Takes just the start year for the badge */}
                </time>
                
                {/* Content Card */}
                <div className="text-xl font-bold text-slate-900">{item.institution}</div>
              </div>
              
              {/* Details */}
              <div className="text-slate-500">{item.degree}</div>
              <div className="text-slate-400 text-sm mb-2">{item.duration} | {item.location}</div>
              <p className="text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}