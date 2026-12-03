import { useState, useEffect } from 'react';

export default function Programs() {

  
  const courseCategories = {
    "Courses for Computer Science Students": [
      {
        title: "AI / ML Research Capstone",
        description: "Research a Real-World Problem with ML",
        details: "For final-year B.E. (AI & ML) students: pick a domain, identify a real problem and research your way to a solution",
        icon: "🔬",
        hasModal: true
      },
      {
        title: "SDLC Course",
        description: "Master Software Development Lifecycle",
        details: "A comprehensive course for Graduates to match their skills with Industry Needs",
        icon: "💻",
        hasModal: true
      },
      {
        title: "Internship",
        description: "Complete Guidance and Support",
        details: "B.E / M.C.A Students looking for projects in last Semester",
        icon: "🎓",
        hasModal: true
      },
      {
        title: "AI / ML Bootcamp",
        description: "Get started with AI and Machine Learning",
        details: "Foundational Machine Learning Course for Beginners",
        icon: "🎓",
        hasModal: true
      },
      {
        title: "Project on AI / ML",
        description: "Machine Learning along with a Project",
        details: "Foundational Machine Learning Course",
        icon: "🎓",
        hasModal: true
      }
      
    ],
    "Career Guidance": [
      {
        title: "Vidya Margadarshi",
        description: "A Web based Career Guidance Application for Students",
        details: "Professional Courses, Colleges, Career Path for 10th grade students, Interaction with Professionals",
        icon: "💻",
        hasModal: true
      }
    ],
    
    "Workshops for Engineering Students": [
      {
        title: "Career Readiness workshops",
        description: "Interviews, Resumes, Communication skills",
        details: "Preparation for your BIG leap into the Industry with Interview preparation, resume reviews, communication skills, and role-based learning tracks",
        icon: "🧘",
        hasModal: true
      },
      {
        title: "Campus Podcast Series",
        description: "Hear it out from the Experts",
        details: "Curated conversations with founders, leaders, and practitioners to expose students to real industry journeys.",
        icon: "🧘‍♀️",
        hasModal: true
      }
    ],
    "Software Development": [
      {
        title: "Complete Software Development",
        description: "Web Application, Mobile, Cloud, AI",
        details: "Get a Software developed, deployed and maintained by our team",
        icon: "🧘",
        hasModal: true
      }
    ],
    "Financial Courses": [
      {
        title: "Learn Finance Easy Way",
        description: "The Path to Financial Literacy",
        details: "Learn Finance the easy way through our curated video content. Watch and learn at your own pace.",
        icon: "💰",
        hasModal: true
      },
      {
        title: "Financial Literacy",
        description: "A Crash Course on Finances",
        details: "For people who are yet to Start Saving and Learn Money Matters",
        icon: "💰",
        hasModal: true
      },
      {
        title: "Capital Markets Mastery",
        description: "Trading, Investing & Wealth Creation",
        details: "For people having Curiosity and Eagerness to Explore the World of Investment",
        icon: "📈",
        hasModal: true
      }
      
    ]
    
  };

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [openCategories, setOpenCategories] = useState(() =>
    Object.fromEntries(
      Object.keys(courseCategories).map((cat, index) => [cat, index === 0]) // ✅ first = true, rest = false
    )
  );

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setSelectedCourse(null);
      }
    };

    if (selectedCourse) {
      window.addEventListener('keydown', handleEscape);
      return () => window.removeEventListener('keydown', handleEscape);
    }
  }, [selectedCourse]);

  const toggleCategory = (category) => {
    setOpenCategories(prev => {
      const isCurrentlyOpen = prev[category];
      // Close all, then open the clicked one (unless it was already open)
      const allClosed = Object.keys(prev).reduce((acc, key) => {
        acc[key] = false;
        return acc;
      }, {});
      return { ...allClosed, [category]: !isCurrentlyOpen };
    });
  };

  return (
    <section id="courses" className="bg-[#f0f2f5] py-6 px-4 sm:px-6 lg:px-30 scroll-mt-28 w-full">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-black mb-6 text-center">Our Services</h2>
        <div className="space-y-4">
          {Object.entries(courseCategories).map(([category, courses]) => (
            <div key={category} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <button
                onClick={() => toggleCategory(category)}
                className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 transition flex justify-between items-center"
              >
                {/* This is where each section header is displayed */}
                <h3 className="text-xl font-bold text-black">{category}</h3>
                <span className={`text-lg text-black transition-transform ${openCategories[category] ? '' : 'rotate-180'}`}>
                  ▼
                </span>
              </button>
              {openCategories[category] && (
                <div className="p-4">
                  <div className="grid md:grid-cols-3 gap-8">
                    {courses.map((course) => (
                      <div
                        key={course.title}
                        onClick={() => course.hasModal && setSelectedCourse(course)}
                        className={`${course.hasModal ? "cursor-pointer group relative" : ""}`}
                      >
                        {course.hasModal && (
                          <div className="absolute inset-0 bg-gradient-to-r from-[#D84C00] to-[#E67E22] rounded-lg opacity-0 group-hover:opacity-100 transition duration-300 blur-lg"></div>
                        )}
                        <div className={`relative bg-white rounded-lg overflow-hidden border transition p-4 h-full ${course.hasModal ? "border-gray-200 group-hover:border-[#D84C00] group-hover:shadow-lg" : "border-gray-200"}`}>
                          <div className="text-4xl mb-2">{course.icon}</div>
                          <h4 className="text-xl font-bold text-black mb-2">{course.title}</h4>
                          <p className="text-[#D84C00] font-semibold text-lg mb-3">{course.description}</p>
                          <p className="text-gray-600">{course.details}</p>
                          {course.hasModal && (
                            <div className="mt-2 pt-2 border-t border-gray-200 text-[#D84C00] text-sm font-semibold group-hover:text-[#E67E22] transition">
                              Find out more →
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {selectedCourse && (
        <div
          className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#D84C00]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="text-4xl mb-4">{selectedCourse.icon}</div>
                  <h2 className="text-4xl font-bold text-black">{selectedCourse.title}</h2>
                </div>
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="text-gray-600 hover:text-[#D84C00] text-3xl font-bold w-8 h-8 flex items-center justify-center"
                >
                  ✕
                </button>
              </div>

              <p className="text-[#D84C00] font-semibold text-lg mb-4">{selectedCourse.description}</p>
              <p className="text-gray-600 text-lg mb-8">{selectedCourse.details}</p>

              {selectedCourse.title === "SDLC Course" && (
                <div>
                  <div className="mb-8 p-4 bg-gray-100 rounded border-l-4 border-[#D84C00]">
                    <p className="text-[#D84C00] text-lg font-semibold flex items-center gap-2">🚀 Bridge the Gap Between Theory and Industry Practice</p>
                    <p className="text-gray-700 mt-2">Gain hands-on experience with real-world projects and industry-standard methodologies</p>
                  </div>

                  <h3 className="text-2xl font-bold text-black mb-6">Complete Software Development Lifecycle Coverage</h3>
                  <div className="space-y-4 mb-8">
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">📋 Requirements Analysis</h4>
                      <p className="text-gray-700 text-sm mt-2">Learn to gather, document, and analyze client requirements using industry tools and techniques</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">🎨 System Design</h4>
                      <p className="text-gray-700 text-sm mt-2">Master architectural patterns, database design, and system modeling with real-world case studies</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">💻 Development</h4>
                      <p className="text-gray-700 text-sm mt-2">Hands-on coding with modern frameworks, version control, and collaborative development practices</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">🔧 Implementation</h4>
                      <p className="text-gray-700 text-sm mt-2">Deploy applications using cloud platforms, containerization, and DevOps best practices</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">🧪 Testing & QA</h4>
                      <p className="text-gray-700 text-sm mt-2">Comprehensive testing strategies including unit, integration, and automated testing frameworks</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">🚀 Deployment</h4>
                      <p className="text-gray-700 text-sm mt-2">Production deployment, monitoring, and maintenance using industry-standard tools and practices</p>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-black mb-6">🏭 Industry-Aligned Practical Training</h3>
                  <div className="grid md:grid-cols-2 gap-4 mb-8">
                    <div className="bg-gray-100 p-4 rounded">
                      <p className="text-black font-semibold mb-2">Real Projects</p>
                      <p className="text-gray-700 text-sm">Work on actual industry scenarios</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded">
                      <p className="text-black font-semibold mb-2">Modern Tools</p>
                      <p className="text-gray-700 text-sm">Latest development environments</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded">
                      <p className="text-black font-semibold mb-2">Agile Methods/Work Distribution</p>
                      <p className="text-gray-700 text-sm">Parallel Work Streams and Integration</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded">
                      <p className="text-black font-semibold mb-2">Code Reviews</p>
                      <p className="text-gray-700 text-sm">Professional feedback process</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded">
                      <p className="text-black font-semibold mb-2">Team Collaboration</p>
                      <p className="text-gray-700 text-sm">Git workflows & teamwork</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded">
                      <p className="text-black font-semibold mb-2">Portfolio Building</p>
                      <p className="text-gray-700 text-sm">Complete projects for resume</p>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-black mb-6">💼 What Makes This Course Different?</h3>
                  <div className="bg-gray-100 p-6 rounded border border-[#D84C00] mb-8">
                    <div className="mb-4">
                      <p className="text-black font-semibold text-lg flex items-center gap-2">👨‍🏫 Learn from Industry experts</p>
                      <p className="text-[#D84C00] ml-6 mt-1">Over 20 years of IT experience</p>
                    </div>
                    <div>
                      <p className="text-black font-semibold text-lg">🎯 100% Practical Focus</p>
                      <p className="text-gray-700 mt-2">You'll graduate with a knowledge of end-to-end application development.</p>
                    </div>
                  </div>
                </div>
              )}

              {selectedCourse.title === "Vidya Margadarshi" && (
                <div>
                  <h3>Visit <a href="https://vidya-margadarshi.com">Vidya Margadarshi</a></h3>
                  <div className="space-y-3">
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">Visit <a href="https://vidya-margadarshi.com">Vidya Margadarshi</a></p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-bold animate-pulse">Study Abroad</p>
                      <p className="text-gray-700 text-sm mt-2">Get details about studying abroad. Information on Universities, Courses, Eligibility and Scholarship opportunities available now!.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">Professional Colleges</p>
                      <p className="text-gray-700 text-sm mt-2">Find Engineering, Medical, Architecture Colleges in Karnataka.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">Courses</p>
                      <p className="text-gray-700 text-sm mt-2">Get to know the Courses available in each college.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">Entrance Exam Dates</p>
                      <p className="text-gray-700 text-sm mt-2">Entrance exam date announcements available.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">Career Path</p>
                      <p className="text-gray-700 text-sm mt-2">Explore various career opportunities according to courses right from 10th grade.</p>
                      <p className="text-gray-700 text-sm mt-2">Identify the path based on Science, Commerce, Arts or Humanities stream.</p>
                    </div>
                    
                  </div>
                </div>
              )}

              {selectedCourse.title === "AI / ML Bootcamp" && (
                <div>
                  {/* <div className="mb-8 p-4 bg-gray-100 rounded border-l-4 border-[#D84C00]">
                    <p className="text-black text-lg font-semibold">AI / ML Bootcamp</p>
                    <p className="text-[#D84C00] mt-2 font-semibold">Foundational Course for Artificial Intelligence and Machine Learning</p>
                  </div> */}

                  <div className="space-y-3">
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">📋 Basics of AI / ML</p>
                      <p className="text-gray-700 text-sm mt-2">Learn how it all started and what it entails.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">🔄 Paradigms of AI / ML</p>
                      <p className="text-gray-700 text-sm mt-2">Understand different approaches and methodologies in AI and ML.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">✅ Should I use AI / ML</p>
                      <p className="text-gray-700 text-sm mt-2">Get to know when to use and when NOT to use AI / ML.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">🛠️ Technologies used to develop AI / ML Applications</p>
                      <p className="text-gray-700 text-sm mt-2">There are varieties of technologies available for developing AI and ML applications. Know them</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">🌍 Real World Projects</p>
                      <p className="text-gray-700 text-sm mt-2">Familiarize with real-world AI / ML applications.</p>
                    </div>
                  </div>
                </div>
              )}



              {selectedCourse.title === "Internship" && (
                <div>
                  <div className="mb-8 p-4 bg-gray-100 rounded border-l-4 border-[#D84C00]">
                    <p className="text-black text-lg font-semibold">Internship For Final Sem B.E / MCA Graduates</p>
                    <p className="text-[#D84C00] mt-2 font-semibold">A Paid Internship by Students, Guidance provided by Experienced Working Professionals</p>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">📋 Project Guidance</p>
                      <p className="text-gray-700 text-sm mt-2">We Guide and Support for your Final Semester Project Work.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">🔄 End to End Support</p>
                      <p className="text-gray-700 text-sm mt-2">Complete project development from idea to implementation.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">✅ Choose Your Own</p>
                      <p className="text-gray-700 text-sm mt-2">Choose your own project domain and work on it with our guidance.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">🛠️ Technology Selection</p>
                      <p className="text-gray-700 text-sm mt-2">Choose your preferred technology stack for project development.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">🏗️ System Design</p>
                      <p className="text-gray-700 text-sm mt-2">Learn System Design of Applications like Netflix, Zomato, Banks, Stock Broker etc.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">🌍 Real World Projects</p>
                      <p className="text-gray-700 text-sm mt-2">Understand real-world applications and challenges.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">👨‍🏫 Industry Experts</p>
                      <p className="text-gray-700 text-sm mt-2">Learn from Industry Experts with 20+ years of experience.</p>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-black mb-6 mt-8">Additional Benefits</h3>
                  <div className="space-y-3">
                    <div className="bg-gray-100 p-4 rounded flex items-start gap-4">
                      <span className="text-xl">📜</span>
                      <div>
                        <p className="text-black font-semibold">Certificate</p>
                        <p className="text-gray-700 text-sm">We provide a certificate upon successful completion of the project.</p>
                      </div>
                    </div>
                    <div className="bg-gray-100 p-4 rounded flex items-start gap-4">
                      <span className="text-xl">⏱️</span>
                      <div>
                        <p className="text-black font-semibold">Duration</p>
                        <p className="text-gray-700 text-sm">4 to 6 Months, depending on the application.</p>
                      </div>
                    </div>
                    <div className="bg-gray-100 p-4 rounded flex items-start gap-4">
                      <span className="text-xl">✓</span>
                      <div>
                        <p className="text-black font-semibold">VTU Registered</p>
                        <p className="text-[#D84C00] text-sm font-semibold">We are working on this.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedCourse.title === "Project on AI / ML" && (
                <div>
                  {/* <div className="mb-8 p-4 bg-gray-100 rounded border-l-4 border-[#D84C00]">
                    <p className="text-black text-lg font-semibold">Get on a Fast Track</p>
                    <p className="text-[#D84C00] mt-2 font-semibold">Get to Know the Learning Path</p>
                    <p className="text-[#D84C00] mt-2 font-semibold">Paradigms of Machine Learning</p>
                    <p className="text-[#D84C00] mt-2 font-semibold">Understand How Things Works!!</p>
                    <p className="text-[#D84C00] mt-2 font-semibold">Know When to Use Machine Learning</p>
                  </div> */}

                  <div className="space-y-3">
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">📋 Get to Know the Learning Path</p>
                      <p className="text-gray-700 text-sm mt-2">Basics Required to Understand Machine Learning</p>
                      <p className="text-gray-700 text-sm mt-2">Topics</p>
                      <p className="text-gray-700 text-sm mt-2">Programming Languages</p>
                      <p className="text-gray-700 text-sm mt-2">Applications of Linear Algebra, Calculus</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">🔄 Paradigms of Machine Learning</p>
                      <p className="text-gray-700 text-sm mt-2">Supervised Learning</p>
                      <p className="text-gray-700 text-sm mt-2">Unsupervised Learning</p>
                      <p className="text-gray-700 text-sm mt-2">Reinforcement Learning</p>
                      <p className="text-gray-700 text-sm mt-2">Generative Learning</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">✅ Understand How Things Works!!</p>
                      <p className="text-gray-700 text-sm mt-2">Learn the underlying principles of Supervised Learning</p>
                      <p className="text-gray-700 text-sm mt-2">Learn the underlying principles Unsupervised Learning</p>
                      
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">🛠️ Know When to Use Machine Learning</p>
                      <p className="text-gray-700 text-sm mt-2">Usecases</p>
                      <p className="text-gray-700 text-sm mt-2">When not to use Machine Learning</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">🌍 Project on ML</p>
                      <p className="text-gray-700 text-sm mt-2">Learn one of the Paradigm with a project</p>
                      <p className="text-gray-700 text-sm mt-2">Know the Challenges and Solutions</p>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-black mb-6 mt-8">Additional Benefits</h3>
                  <div className="space-y-3">
                    <div className="bg-gray-100 p-4 rounded flex items-start gap-4">
                      <span className="text-xl">📜</span>
                      <div>
                        <p className="text-black font-semibold">Certificate</p>
                        <p className="text-gray-700 text-sm">We provide a certificate upon successful completion of the Course.</p>
                      </div>
                    </div>
                    <div className="bg-gray-100 p-4 rounded flex items-start gap-4">
                      <span className="text-xl">⏱️</span>
                      <div>
                        <p className="text-black font-semibold">Duration</p>
                        <p className="text-gray-700 text-sm">4 to 6 Months, depending on Fasttrack on Normal Pace</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedCourse.title === "AI / ML Research Capstone" && (
                <div>
                  <div className="mb-8 p-4 bg-gray-100 rounded border-l-4 border-[#D84C00]">
                    <p className="text-[#D84C00] text-lg font-semibold">🎯 Don't just build a project. Research one.</p>
                    <p className="text-gray-700 mt-2">A mentored, time-framed programme that takes final-year students from data-science basics to a research-backed solution for a real-world problem.</p>
                  </div>

                  <h3 className="text-2xl font-bold text-black mb-6">Programme Journey</h3>
                  <div className="space-y-4 mb-8">
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">📊 1. Foundations of Data Science & Machine Learning</p>
                      <p className="text-gray-700 text-sm mt-2">Working with data, exploratory analysis, core ML algorithms and how to evaluate models.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">🧭 2. Choose a Domain</p>
                      <p className="text-gray-700 text-sm mt-2">Finance, Healthcare, Cybersecurity, Agriculture or Education — explore the domain, its data and its open challenges.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">🔍 3. Identify a Real-World Problem</p>
                      <p className="text-gray-700 text-sm mt-2">Survey existing work, pick one meaningful problem and frame it as a clear research question.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">🧪 4. Deep Dive Towards a Solution</p>
                      <p className="text-gray-700 text-sm mt-2">Build baselines, experiment, iterate and evaluate your approach against the research question.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">📝 5. Report & Present</p>
                      <p className="text-gray-700 text-sm mt-2">Document your methodology and findings as a research report and present your work.</p>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-black mb-6">Guidance Provided On</h3>
                  <div className="grid md:grid-cols-2 gap-4 mb-8">
                    <div className="bg-gray-100 p-4 rounded">
                      <p className="text-black font-semibold">🤖 All aspects of Machine Learning</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded">
                      <p className="text-black font-semibold">🌐 Domain exploration</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded">
                      <p className="text-black font-semibold">🎯 Problem identification</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded">
                      <p className="text-black font-semibold">🛠️ Working towards the solution</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded">
                      <p className="text-black font-semibold">📚 Basics of research — literature survey, methodology, writing</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded">
                      <p className="text-black font-semibold">⏱️ Time-framed milestones and mentor reviews</p>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-black mb-6">Who Should Join</h3>
                  <div className="space-y-3">
                    <div className="bg-gray-100 p-4 rounded border border-[#D84C00] flex items-start gap-3">
                      <span className="text-xl">🎓</span>
                      <div>
                        <p className="text-black font-semibold">Students in the final year of B.E. (AI & ML)</p>
                        <p className="text-gray-700 text-sm">Ideal for your final-year project — a research-based, time-framed project you can confidently present and showcase.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedCourse.title === "Complete Software Development" && (
                <div>
                  <div className="space-y-4 mb-8">
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">📚 End-to-End Modern Architecture</p>
                      <p className="text-gray-700 text-sm mt-2">We engineer scalable web applications, native mobile apps, native cloud architectures, and intelligence-driven AI solutions tailored to complex business requirements.</p>
                    </div>
                    
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">Continuous Integration & Delivery (CI/CD)</p>
                      <p className="text-gray-700 text-sm mt-2">Our automated deployment pipelines ensure rapid, secure, and zero-downtime software releases with rigorous quality assurance testing.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">Proactive Performance Maintenance</p>
                      <p className="text-gray-700 text-sm mt-2">We provide 24/7 system monitoring, immediate bug mitigation, software patching, and API updates to guarantee maximum platform availability.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">Cloud Infrastructure Optimization</p>
                      <p className="text-gray-700 text-sm mt-2">We orchestrate and manage secure cloud computing environments on AWS, Azure, or GCP to lower operational overhead and maximize performance efficiency.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">Scalable AI & Data Integration</p>
                      <p className="text-gray-700 text-sm mt-2">Our engineering teams integrate advanced machine learning models, custom APIs, and secure database solutions into your existing technical ecosystem.</p>
                    </div>
                  </div>
                </div>
              )}



              {selectedCourse.title === "Capital Markets Mastery" && (
                <div>
                  <h3 className="text-2xl font-bold text-black mb-6">Course Curriculum</h3>

                  <div className="space-y-3 mb-8">
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">📊 Introduction to the Stock Market</p>
                      <p className="text-gray-700 text-xs mt-1">Understanding market structure, participants, and how trading works.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">💰 Risk & Money Management</p>
                      <p className="text-gray-700 text-xs mt-1">Essential principles to protect capital and maximize profits.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">🕯️ Candlestick Basics</p>
                      <p className="text-gray-700 text-xs mt-1">Foundations of candlestick patterns and their significance.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">🔍 Advanced Candlestick Secrets</p>
                      <p className="text-gray-700 text-xs mt-1">Hidden insights for better market interpretation.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">⬇️ Reversal Patterns - I</p>
                      <p className="text-gray-700 text-xs mt-1">Key candlestick signals for market reversals.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">⬆️ Reversal Patterns - II</p>
                      <p className="text-gray-700 text-xs mt-1">Deep dive into advanced reversal formations.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">📈 Indicators & Their Applications - I</p>
                      <p className="text-gray-700 text-xs mt-1">Understanding key technical indicators.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">📊 Indicators & Their Applications - II</p>
                      <p className="text-gray-700 text-xs mt-1">Combining indicators for stronger analysis.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">🧠 Trading Psychology & Mind-set Mastery</p>
                      <p className="text-gray-700 text-xs mt-1">Overcoming emotional biases and building discipline.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">🎯 Winning Strategies & Stock Selection</p>
                      <p className="text-gray-700 text-xs mt-1">Proven techniques, screeners, and trade execution.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">💹 Price Action Mastery</p>
                      <p className="text-gray-700 text-xs mt-1">Institutional trading secrets.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">📐 Chart Patterns & Their Significance</p>
                      <p className="text-gray-700 text-xs mt-1">Identifying high-probability setups.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">🔢 Fibonacci Retracement</p>
                      <p className="text-gray-700 text-xs mt-1">Fibonacci levels for entry and exit points.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">🔀 Divergence & Hidden Divergence</p>
                      <p className="text-gray-700 text-xs mt-1">The secrets untold.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">🚀 Introduction to Derivatives</p>
                      <p className="text-gray-700 text-xs mt-1">Understanding futures and options.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">📊 Futures Trading Essentials</p>
                      <p className="text-gray-700 text-xs mt-1">How futures contracts work and trading.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">📞 Options Trading Basics</p>
                      <p className="text-gray-700 text-xs mt-1">Calls, puts, and how to leverage options for profits.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">🔗 Reading the Option Chain</p>
                      <p className="text-gray-700 text-xs mt-1">Analysing open interest, and implied volatility.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">📈 Trend Identification Using Derivative Data</p>
                      <p className="text-gray-700 text-xs mt-1">Using futures and options data for market direction.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">🎓 Mastering Derivative Trading</p>
                      <p className="text-gray-700 text-xs mt-1">Trade derivatives with confidence.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">🔐 Deep Dive into Risk & Money Management Psychology</p>
                      <p className="text-gray-700 text-xs mt-1">Building a rule-based trading system. Mastering emotional control & decision-making.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">⚙️ Options Greeks Explained</p>
                      <p className="text-gray-700 text-xs mt-1">Learn Delta, Theta, Vega, and Gamma.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">🎯 Advanced Option Strategies</p>
                      <p className="text-gray-700 text-xs mt-1">Spreads, Straddles, Strangles, and Iron Condors.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">🛡️ Hedging Portfolio with Derivatives</p>
                      <p className="text-gray-700 text-xs mt-1">Managing risk in volatile markets.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">✅ Creating Zero-Loss (Low Risk) Strategies</p>
                      <p className="text-gray-700 text-xs mt-1">Delta-neutral & gamma scalping techniques.</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">⚡ BTST/STBT & Options Trading</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold text-sm">📊 Swing, Positional Trading</p>
                      <p className="text-gray-700 text-xs mt-1">Combining candlesticks with key technical indicators.</p>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-black mb-6">Course Highlights</h3>
                  <div className="space-y-3">
                    <div className="bg-gray-100 p-4 rounded border border-[#D84C00] flex items-start gap-3">
                      <span className="text-xl">🎯</span>
                      <div>
                        <p className="text-black font-semibold">Limited Seats</p>
                      </div>
                    </div>
                    <div className="bg-gray-100 p-4 rounded flex items-start gap-3">
                      <span className="text-xl">✅</span>
                      <div>
                        <p className="text-black font-semibold">Live classes from SEBI Registered Research Analyst</p>
                      </div>
                    </div>
                    <div className="bg-gray-100 p-4 rounded flex items-start gap-3">
                      <span className="text-xl">✅</span>
                      <div>
                        <p className="text-black font-semibold">Lifetime community access</p>
                      </div>
                    </div>
                    <div className="bg-gray-100 p-4 rounded flex items-start gap-3">
                      <span className="text-xl">📍</span>
                      <div>
                        <p className="text-black font-semibold">Mode: Online / Offline (Live Classes)</p>
                      </div>
                    </div>
                    <div className="bg-gray-100 p-4 rounded flex items-start gap-3">
                      <span className="text-xl">🕒</span>
                      <div>
                        <p className="text-black font-semibold">Time: 7:30 PM - 9:30 PM (Mon-Fri)</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}


              {selectedCourse.title === "Learn Finance Easy Way" && (
                <div>
                  <div className="mb-6 p-4 bg-gray-100 rounded border-l-4 border-[#D84C00]">
                    <p className="text-black font-semibold text-lg">Learn at Your Own Pace</p>
                    <p className="text-gray-700 mt-2">Watch our curated video playlist and build your financial knowledge step by step.</p>
                  </div>

                  <div className="bg-gray-100 p-6 rounded border border-[#D84C00] flex items-center gap-4">
                    <span className="text-4xl">▶️</span>
                    <div>
                      <p className="text-black font-semibold text-lg mb-1">YouTube Playlist</p>
                      <a
                        href="https://www.youtube.com/playlist?list=PLACEHOLDER"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#D84C00] font-semibold hover:underline"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Watch: Learn Finance Easy Way →
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {selectedCourse.title === "Financial Literacy" && (
                <div>
                  <h3 className="text-2xl font-bold text-black mb-6">Course Modules</h3>

                  <div className="space-y-4 mb-8">
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">📚 Basics of Economics</p>
                      <p className="text-gray-700 text-sm mt-2">Learn the fundamentals of economics and financial principles.</p>
                    </div>
                    {/* <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">🏛️ Govt Functioning</p>
                      <p className="text-gray-700 text-sm mt-2">Understand how government functions and its impact on the economy.</p>
                    </div> */}
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">📊 Economic Indicators</p>
                      <p className="text-gray-700 text-sm mt-2">Key Concepts of Economic Indicators and their significance.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">🏦 Banking System</p>
                      <p className="text-gray-700 text-sm mt-2">Know Structure and Functioning of the Banking System.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">💵 Earning & Savings</p>
                      <p className="text-gray-700 text-sm mt-2">Earning is mandatory but Savings is Essential.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <p className="text-black font-semibold">📈 Investment Horizons</p>
                      <p className="text-gray-700 text-sm mt-2">Explore the Opportunities to Grow Your Money.</p>
                    </div>
                  </div>

                  <div className="bg-gray-100 p-6 rounded border border-[#D84C00]">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">⏱️</span>
                      <div>
                        <p className="text-black font-semibold text-lg">Duration</p>
                        <p className="text-[#D84C00] font-semibold">3 Weeks, 3 Hours/Week</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedCourse.title === "Career Readiness workshops" && (
                <div>
                  <h3 className="text-2xl font-bold text-black mb-6">Career readiness workshops</h3>
                  <h3 className="text-2xl font-bold text-black mb-6">What You'll Learn</h3>
                  <div className="space-y-4 mb-8">
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">Industry-Aligned Skill Assessment</h4>
                      <p className="text-gray-700 text-sm mt-2">Evaluates current student capabilities against real-world engineering job requirements.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">Resume & Portfolio Engineering</h4>
                      <p className="text-gray-700 text-sm mt-2">Guides students in building technical portfolios that stand out to top recruiters.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">Mock Interviews & Feedback</h4>
                      <p className="text-gray-700 text-sm mt-2">Provides realistic interview simulations with direct feedback from experienced industry professionals.</p>
                    </div>

                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">Corporate Navigation Skills</h4>
                      <p className="text-gray-700 text-sm mt-2">Teaches essential workplace communication, professional ethics, and teamwork dynamics.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">Job Search Strategy</h4>
                      <p className="text-gray-700 text-sm mt-2">Equips students with networking techniques and LinkedIn optimization strategies for hidden opportunities.</p>
                    </div>
                  </div>
                </div>
              )}

              {selectedCourse.title === "Campus Podcast Series" && (
                <div>
                  <h3 className="text-2xl font-bold text-black mb-6">Advanced Modules</h3>
                  <div className="space-y-4 mb-8">
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">End-to-End Production Training</h4>
                      <p className="text-gray-700 text-sm mt-2">Covers the entire workflow from initial concept and scriptwriting to final audio editing.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">Institutional Brand Amplification</h4>
                      <p className="text-gray-700 text-sm mt-2">Establishes a professional media asset to highlight campus achievements, research, and alumni success.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">Communication Skill Development</h4>
                      <p className="text-gray-700 text-sm mt-2">Enhances student confidence, public speaking, active listening, and professional interviewing techniques.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">Technical Setup Mastering</h4>
                      <p className="text-gray-700 text-sm mt-2">Provides hands-on experience with industry-standard audio hardware and digital editing software.</p>
                    </div>
                    <div className="bg-gray-100 p-4 rounded border-l-4 border-[#D84C00]">
                      <h4 className="text-black font-semibold flex items-center gap-2">Distribution & Growth Strategy</h4>
                      <p className="text-gray-700 text-sm mt-2">Teaches students how to launch, market, and sustain a podcast on major streaming platforms.</p>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={() => setSelectedCourse(null)}
                className="mt-8 w-full bg-[#D84C00] hover:bg-[#C24200] text-white font-bold py-3 rounded-lg transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}