import Link from "next/link";

export default function Hero() {
  return (
    // <section>: Semantically correct tag for a major section of the page.
    // 'bg-gray-50': A very slight gray background to differentiate from the white navbar.
    <section id="hero" className="bg-gray-50 flex items-center">
      
      {/* Container: Centers content horizontally and adds padding */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 ">
        
        {/* Grid Layout: 1 column on small screens, 2 columns on medium (md) screens+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* ---- Left Column: Text Content ---- */}
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
              Hi, I'm <span className="text-blue-600">Karthik Ravi</span>
            </h1>
            <h2 className="mt-4 text-xl md:text-2xl font-medium text-gray-700">
              Full Stack Engineer & AI Enthusiast
            </h2>
            <p className="mt-6 text-lg text-gray-600 max-w-lg">
              Final year Master's in CS student specializing in building scalable web applications and integrating secure, local Machine Learning solutions.
            </p>

            {/* Buttons Container */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href="#projects"
                className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition"
              >
                View Projects
              </Link>
              <a
                href="/resume.pdf" // Points to public/resume.pdf
                download="Karthik_Ravi_Resume.pdf" // The name the user sees when saving
                className="inline-flex justify-center items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition"
              >
                {/* Download Icon */}
                <svg 
                  className="w-5 h-5 mr-2 -ml-1 text-gray-500" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Resume
              </a>
            </div>
          </div>

         
        </div>
      </div>
    </section>
  );
}