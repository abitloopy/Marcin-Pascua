import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjCard from "../ui/ProjCard";
import SlideUpComponent from "../animations/SlideUpComponent";

const projectsData = [
  {
    image: "/chishore-pic.png",
    title: "Chishore",
    year: "2026",
    category: "Web Dev",
    subtitle: "Developed a responsive yacht booking website with a modern user interface, enabling users to explore luxury yachts, browse destinations, and book charter experiences through an intuitive and engaging frontend experience.",
    badge: ["HTML", "CSS", "JavaScript", "React", "EmailJS"],
    link: "https://chishore.vercel.app/"
  },
  {
    image: "/Herrola.png",
    title: "Herrola Residences",
    year: "2026",
    category: "Web Dev",
    subtitle: "Developed a responsive condominium residences website with a clean architectural interface, enabling prospective buyers to explore floor plans, preview interactive amenities, filter nearby BGC landmarks, and schedule private tours through an engaging, EmailJS-powered experience.",
    badge: ["React", "TypeScript", "Tailwind CSS", "Vite", "EmailJS"],
    link: "https://herrola.vercel.app"
  },
  {
    image: "/recap.png",
    title: "RECAP",
    year: "2026",
    category: "Web Dev",
    subtitle: "Led the UI/UX design and frontend development of a mobile-responsive Quiz Bowl management system using React and Supabase. The platform automates answer recognition and scoring via Computer Vision, OCR, and CNN technologies, featuring intuitive event workflows, real-time participant monitoring, and live leaderboard updates.",
    badge: ["Computer Vision", "OCR", "CNN", "React", "Supabase"],
    link: "https://www.kaja-recap.online/"
  },
  {
    image: "/beecon.png",
    title: "BEECON",
    year: "2026",
    category: "UI/UX",
    subtitle: "A desktop-first SaaS analytics platform that helps small businesses monitor performance, review transactions, generate reports, and respond to important alerts, all from a single, unified workspace.",
    badge: ["Figma"],
    link: "https://www.figma.com/proto/LWfXFGxopYt4xauUD8qGyE/BEECON?node-id=64-1480&t=O1s57yC5lLt4CpHL-1"
  },
  {
    image: "/chew.png",
    title: "Chew!",
    year: "2026",
    category: "UI/UX",
    subtitle: "Conducted an end-to-end UX case study and interactive Figma prototype for an AI-powered smart meal planner. Defined user personas, information architecture, and user flows to deliver personalized recipe recommendations tailored to dietary needs, creating an intuitive and accessible meal planning experience.",
    badge: ["Figma"],
    link: "https://www.figma.com/proto/GQsry4a2UP5MapALYoFhZU/Chew-App?node-id=0-1&t=pLlWUjMdpooUQjPd-1"
  },
  {
    image: "/zura.png",
    title: "Zura",
    year: "2026",
    category: "UI/UX",
    subtitle: "Developed an end-to-end UX case study and interactive Figma prototype for a gamified recycling platform that promotes sustainable waste disposal. Conducted UX research and designed intuitive user journeys for activity tracking, point accumulation, and reward redemption to make eco-friendly habits rewarding and engaging.",
    badge: ["Figma"],
    link: "https://www.figma.com/proto/CA0PTO9pATWMmpGaRjmF9v/Zura?node-id=0-1&t=Nvb4hGSJ5qWwtfAr-1"
  },
  {
    image: "/saligra.png",
    title: "Saligra",
    year: "2026",
    category: "Web Dev",
    subtitle: "An intelligent borrower reliability and risk-scoring platform powered by the Model Context Protocol (MCP), evaluating creditworthiness through automated data analysis.",
    badge: ["React", "Tailwind CSS", "MCP Server", "Express", "TypeScript", "Node.js"],
    link: null
  },
  {
    image: "/scholaria.png",
    title: "Scholaria",
    year: "2026",
    category: "Web Dev",
    subtitle: "A smart scholarship recommendation platform that matches students with tailored academic opportunities based on eligibility criteria, streamlined applications, and real-time tracking.",
    badge: ["React", "Supabase", "Tailwind CSS"],
    link: null,
    hidden: true
  },
  {
    image: "/beedget.png",
    title: "Beedget",
    year: "2025",
    category: "Web Dev",
    subtitle: "Developed a desktop budgeting application in C# and .NET that logs income and expenses, organizes them into spending categories, and updates the running balance with every entry. Built spending summaries and category reports to help users track where their money goes and see when they are close to their budget limits.",
    badge: ["C#", ".NET", "SQL Server Management Studio (SSMS)"],
    link: null
  }
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const carouselRef = useRef(null);

  const categories = ["All", "Web Dev", "UI/UX"];

  const visibleProjects = projectsData.filter((p) => !p.hidden);

  const filteredProjects = selectedCategory === "All"
    ? visibleProjects
    : visibleProjects.filter((p) => p.category === selectedCategory);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const scrollPrev = () => {
    if (carouselRef.current) {
      const card = carouselRef.current.querySelector(".project-card-item");
      const scrollAmount = card ? card.offsetWidth + 16 : 300;
      carouselRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    }
  };

  const scrollNext = () => {
    if (carouselRef.current) {
      const card = carouselRef.current.querySelector(".project-card-item");
      const scrollAmount = card ? card.offsetWidth + 16 : 300;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <SlideUpComponent>
      <section 
        id="projects" 
        className="w-full bg-[#fcfcf9] py-20 sm:py-24 md:py-28 px-6 sm:px-8 md:px-12 lg:px-16 font-poppins scroll-mt-20 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto w-full">
          
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-10 sm:mb-12 md:mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-[44px] font-bold text-[#637C50] tracking-tight leading-tight">
              My Featured Projects
            </h2>
            <p className="text-gray-700 text-sm sm:text-base max-w-2xl leading-relaxed mt-2.5 sm:mt-3">
              A collection of my recent work, showcasing my expertise in web development, software engineering, and UI/UX design.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center justify-center gap-6 sm:gap-10 md:gap-16 mb-10 sm:mb-12 md:mb-14">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`relative !bg-transparent hover:!bg-transparent active:!bg-transparent focus:!bg-transparent !border-0 !outline-none !shadow-none pb-2 sm:pb-2.5 px-1 sm:px-2 text-sm sm:text-base md:text-lg transition-colors cursor-pointer select-none ${
                    isActive ? "text-[#637C50] font-bold" : "text-[#5a6b82] hover:text-[#637C50] font-semibold"
                  }`}
                  style={{ backgroundColor: "transparent" }}
                >
                  <span>{category}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeProjectTab"
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#637C50]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile: Horizontal Carousel with Sneak Peek of Next Card (< md) */}
          <div className="md:hidden w-full">
            <div 
              ref={carouselRef}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory py-4 -mr-6 sm:-mr-8 pr-6 sm:pr-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] scroll-smooth"
            >
              {filteredProjects.map((project) => (
                <div
                  key={project.title}
                  className="project-card-item w-[82vw] max-w-[340px] shrink-0 snap-start flex flex-col h-full"
                >
                  <ProjCard
                    image={project.image}
                    title={project.title}
                    year={project.year}
                    subtitle={project.subtitle}
                    badge={project.badge}
                    category={project.category}
                    link={project.link}
                  />
                </div>
              ))}
            </div>

            {/* Mobile Carousel Round Arrow Buttons (<) (>) */}
            <div className="flex items-center justify-center gap-4 mt-8 sm:mt-10">
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Previous project"
                className="w-12 h-12 rounded-full bg-white border border-gray-200 text-gray-700 flex items-center justify-center hover:border-gray-400 hover:text-black active:scale-95 shadow-sm transition-all cursor-pointer select-none"
              >
                <i className="fa-solid fa-chevron-left text-xs"></i>
              </button>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Next project"
                className="w-12 h-12 rounded-full bg-white border border-gray-200 text-gray-700 flex items-center justify-center hover:border-gray-400 hover:text-black active:scale-95 shadow-sm transition-all cursor-pointer select-none"
              >
                <i className="fa-solid fa-chevron-right text-xs"></i>
              </button>
            </div>
          </div>

          {/* Desktop: 6 Projects Grid (>= md) */}
          <motion.div 
            layout 
            className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="h-full flex"
                >
                  <ProjCard
                    image={project.image}
                    title={project.title}
                    year={project.year}
                    subtitle={project.subtitle}
                    badge={project.badge}
                    category={project.category}
                    link={project.link}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>
    </SlideUpComponent>
  );
}
