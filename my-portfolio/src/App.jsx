import { useState, useEffect } from "react";
import bgPortfolio from "./assets/bg_portfolio.png";
import cognizantLogo from "./assets/cognizant-logo.png";

function App() {
  const [activeSection, setActiveSection] = useState("home");

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Update active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "work", "projects", "contact"];
      const scrollPosition = window.scrollY + 80;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const projects = [
    {
      title: "Bus Reservation System",
      desc: "A comprehensive microservices-based bus reservation system built with Spring Boot, providing user authentication, bus management, route planning, scheduling, and booking capabilities.",
      tags: ["Java" ,"Spring Boot" ,"MySQL", "JWT", "Microservices", "React" ,"Junit & Mockito" ],
      link: "https://github.com/I-am-Rishabh/BusPort",
    },
    {
      title: "Video Calling Website",
      desc: "OneRoomConnect is a real-time video chat web application built with React.js, Node.js, Socket.IO, and WebRTC. The app allows two users to join a room and start a live video/audio conversation directly in their browsers with peer-to-peer streaming for optimal performance.",
      tags: ["React"," Node.js" ,"Socket.IO" ,"WebRTC"],
      link: "https://github.com/I-am-Rishabh/oneRoomConnect",
    },
    {
      title: "Multiple device live location Mapping(compatible with chrome only)",
      desc: "A real-time multi-user tracking system built using Node.js, Socket.io, and Leaflet.js.It allows multiple users to share their location on a live map — perfect for delivery apps, fleet management, event coordination, and more.",
      tags: ["Node.js" ,"Socket.IO" ,"Leaflet"],
      link: "https://github.com/I-am-Rishabh/MultiUserTracker",
    },
    {
      title: "Document Storing and Sharing Website(In-progress)",
      desc: "CloudShare is a secure web application for uploading, storing, and sharing documents. Built with React.js, Node.js, and cloud storage services, the platform allows users to organize files, generate shareable links, and control access by assigning specific permissions (view/edit/download) to selected users or email addresses. It ensures safe storage with encryption, real-time access management, and an intuitive interface for seamless document collaboration.",
      tags: ["React.js","Spring Boot","MongoDB","Tailwind CSS","Clerk Auth","Lucide Icons"],
      link: "https://github.com/I-am-Rishabh/Doc-StoringNSharing-website",
    },
  ];

  const workExperiences = [
    {
      title: "Programmer Analyst Trainee",
      company: "Cognizant",
      duration: "May 2025 – August 2025",
      description: [
        "Developed scalable backend services using Java 17, Spring Boot within a microservices architecture.",
        "Implemented REST APIs with Spring Data JPA and ensured robust input validation using Jakarta Validation.",
        "Configured Service discovery and load balancing with Eureka Server to enhance scalability and availability.",
        "Implemented secure access controls including JWT-based authentication and role-based authorization.",
        "Wrote comprehensive unit and integration tests using JUnit and Mockito, improving code reliability .",
        "Contributed to frontend using React, building responsive user interfaces and integrating RESTful endpoints.",
      ],
      tags: ["Java", "Spring Boot", "Spring Rest", "MySQL", "Microservices","JWT Auth","Junit","Mockito","React"],
       logo: cognizantLogo,
    },
  ];

  return (
    <div className="bg-black text-gray-200 font-apple-system min-h-screen antialiased">
      {/* Fixed Navbar - Dark Apple-like */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-lg border-b border-gray-800 z-50 py-3">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <button
            onClick={() => scrollToSection("home")}
            className="text-xl font-bold bg-gradient-to-r from-apple-orange-start via-apple-orange-mid to-apple-orange-end bg-clip-text text-transparent hover:opacity-80 transition-opacity duration-200"
          >
            Rishabh Prasad
          </button>
          <div className="flex space-x-8">
            {[
              { id: "home", label: "Home" },
              { id: "work", label: "Experience" },
              { id: "projects", label: "Projects" },
              { id: "contact", label: "Contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative text-gray-400 hover:text-gray-100 transition-all duration-200 text-base
                  ${
                    activeSection === item.id
                      ? "text-gray-100 font-medium before:absolute before:bottom-0 before:left-0 before:w-full before:h-0.5 before:bg-gray-100"
                      : ""
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Home Section */}
      {/* Radial gradient background applied directly */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${bgPortfolio})` }}
      >
       <div className="max-w-6xl mx-auto px-8 text-center relative z-10 py-20">
  <div className="mb-10">
    <h1 className="text-5xl md:text-7xl font-semibold mb-6 leading-tight">
      <span className="text-black">Hi, I'm</span>
      <span className="bg-gradient-to-r from-black via-gray-800 to-gray-600 bg-clip-text text-transparent text-7xl md:text-9xl ml-4 inline-block font-bold">
        Rishabh
      </span>
    </h1>
    <p className="text-xl text-gray-800 max-w-4xl mx-auto leading-relaxed font-light">
      A passionate <span className="font-medium text-black">Backend Developer</span> focused on crafting robust <span className="text-black font-bold">REST APIs</span>, scalable <span className="text-black font-bold">microservices</span>, and secure<span className="text-black font-bold"> authentication systems</span>.
    </p>
  </div>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mt-12">
            <a
              href="https://github.com/I-am-Rishabh"
              target="_blank"
              rel="noreferrer"
              className="group px-10 py-3 bg-gray-100 text-black rounded-full shadow-md hover:bg-white transform hover:scale-105 transition-all duration-300 font-medium text-lg flex items-center justify-center min-w-[180px]"
            >
              GitHub
              <svg
                className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/rishabh-prasad-76b164237/"
              target="_blank"
              rel="noreferrer"
              className="group px-10 py-3 border border-gray-500 text-gray-200 rounded-full hover:border-gray-100 hover:text-white transform hover:scale-105 transition-all duration-300 font-medium text-lg flex items-center justify-center min-w-[180px]"
            >
              LinkedIn
              <svg
                className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Work Experience Section */}
      <section id="work" className="py-24 bg-gray-950 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold text-gray-100 mb-4">
              Work{" "}
              <span className="bg-gradient-to-r from-apple-orange-start to-apple-orange-end bg-clip-text text-transparent">
                Experience
              </span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              My journey in backend development, from internships to project
              contributions.
            </p>
          </div>

          <div className="space-y-12">
            {workExperiences.map((job, index) => (
              <div
  key={index}
  className="group p-8 bg-gray-900 border border-gray-800 rounded-xl shadow-sm hover:shadow-lg hover:shadow-gray-700/20 transform hover:-translate-y-1 transition-all duration-300 relative flex justify-between items-start"
>
  <div className="relative z-10 max-w-[80%]">
    <h3 className="text-2xl font-semibold text-gray-100 mb-1">{job.title}</h3>
    <p className="text-lg text-gray-300 mb-1">{job.company}</p>
    <p className="text-base text-gray-500 mb-5">{job.duration}</p>

    <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4 mb-6">
      {job.description.map((point, i) => (
        <li key={i}>{point}</li>
      ))}
    </ul>

    <div className="flex flex-wrap gap-2 mt-4">
      {job.tags.map((tag) => (
        <span
          key={tag}
          className="px-3 py-1 text-sm bg-gray-800 text-gray-400 rounded-full border border-gray-700"
        >
          {tag}
        </span>
      ))}
    </div>
  </div>

  {job.logo && (
    <img
      src={job.logo}
      alt={`${job.company} logo`}
      className="w-16 h-16 object-contain rounded-md border border-gray-700 bg-gray-800 p-2 flex-shrink-0 ml-6"
    />
  )}
</div>

            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="py-24 bg-black border-t border-gray-800"
      >
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold text-gray-100 mb-4">
              My{" "}
              <span className="bg-gradient-to-r from-apple-orange-start to-apple-orange-end bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              A collection of my backend-focused projects showcasing various
              technologies.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="group p-7 bg-gray-950 border border-gray-800 rounded-xl shadow-sm hover:shadow-lg hover:shadow-gray-700/20 transform hover:-translate-y-1 transition-all duration-300 relative"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold bg-gradient-to-r from-apple-orange-start to-apple-orange-end bg-clip-text text-transparent">
                      {project.title}
                    </h3>
                    <svg
                      className="w-5 h-5 text-gray-500 group-hover:text-gray-300 transition-colors duration-200"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM5 9a1 1 0 000 2h4a1 1 0 000-2H5zm10 0a1 1 0 000 2h-4a1 1 0 000-2h4z" />
                    </svg>
                  </div>

                  <p className="text-gray-300 leading-relaxed mb-5 text-base">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-sm bg-gray-800 text-gray-400 rounded-full border border-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center px-8 py-3 w-fit bg-gradient-to-r from-apple-orange-start via-apple-orange-mid to-apple-orange-end text-white rounded-full hover:opacity-90 transform hover:scale-105 transition-all duration-300 font-medium text-base shadow-sm"
                  >
                    View Code
                    <svg
                      className="w-4 h-4 ml-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-24 bg-gray-950 border-t border-gray-800"
      >
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold text-gray-100 mb-4">
              Get in{" "}
              <span className="bg-gradient-to-r from-apple-orange-start to-apple-orange-end bg-clip-text text-transparent">
                Touch
              </span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
              I'm open to backend roles, internships, and exciting
              collaborations. Let's connect and build something amazing
              together!
            </p>
          </div>

          <div className="max-w-xl mx-auto">
            <form
  action="https://formspree.io/f/xpwjbgrj" // 🔹 Replace with your endpoint
  method="POST"
  className="space-y-6"
>
  <div>
    <input
      type="text"
      name="name"
      placeholder="Your Name"
      required
      className="w-full px-5 py-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500 transition-all duration-200 text-base"
    />
  </div>

  <div>
    <input
      type="email"
      name="email"
      placeholder="Your Email"
      required
      className="w-full px-5 py-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500 transition-all duration-200 text-base"
    />
  </div>

  <div>
    <textarea
      name="message"
      placeholder="Your Message"
      rows="6"
      required
      className="w-full px-5 py-3 bg-gray-900 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500 transition-all duration-200 resize-none text-base"
    />
  </div>

  <button
    type="submit"
    className="w-full px-8 py-3 bg-gradient-to-r from-apple-orange-start via-apple-orange-mid to-apple-orange-end text-white rounded-full font-medium hover:opacity-90 transform hover:scale-105 transition-all duration-300 shadow-sm text-lg"
  >
    Send Message
  </button>
</form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 text-gray-500 text-center py-10">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-base">
            © {new Date().getFullYear()}{" "}
            <span className="text-gray-100 font-medium">Rishabh Prasad</span> •
            Java Backend Developer
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
