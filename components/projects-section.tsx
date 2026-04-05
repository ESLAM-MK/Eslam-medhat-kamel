"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Star } from "lucide-react"

const projects = [
  {
    title: "Student Information Management System",
    description:
      "A comprehensive student management system built with the MERN stack. Features include student records, search functionality, and data visualization.",
    image: "/images/projects/student-management.jpg",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/ESLAM-MK/Student-information-management-system",
    featured: true,
  },
  {
    title: "E-Commerce App",
    description:
      "A full-featured e-commerce application built with Angular during ITI internship. Includes product catalog, shopping cart, and user authentication.",
    image: "/images/projects/ecommerce.jpg",
    technologies: ["Angular", "TypeScript", "Bootstrap", "HTML", "CSS"],
    github: "https://github.com/ESLAM-MK/E-Commerce-App",
  },
  {
    title: "Memory Game",
    description:
      "An interactive memory card matching game with smooth flip animations, score tracking, and timer functionality.",
    image: "/images/projects/memory.PNG",
    technologies: ["HTML", "CSS", "TypeScript", "Bootstrap"],
    github: "https://github.com/ESLAM-MK/Memory-Game",
  },
  {
    title: "Bento Grid Main Page",
    description:
      "A modern bento-style grid layout showcasing CSS Grid capabilities with responsive design and clean aesthetics.",
    image: "/images/projects/bento-grid.jpg",
    technologies: ["HTML", "CSS", "CSS Grid"],
    github: "https://github.com/ESLAM-MK/Bento-grid-main-page",
  },
  {
    title: "Responsive Web Page -food page-",
    description:
      "A responsive restaurant/food ordering landing page with modern design, menu sections, and appetizing visuals.",
    image: "/images/projects/food-project.jpg",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ESLAM-MK/food-project-web-page-",
  },
]

export function ProjectsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="projects" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-4" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Here are some of my recent projects showcasing my skills in full-stack web development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group bg-background rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 ${project.featured ? "md:col-span-2 lg:col-span-1" : ""
                } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {project.featured && (
                  <div className="absolute top-3 right-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                    Featured
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <div className="flex gap-3">
                    <Button asChild size="sm" variant="secondary" className="gap-2">
                      <Link href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4" />
                        Code
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                </div>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-muted text-xs font-medium text-muted-foreground rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`text-center mt-12 transition-all duration-700 delay-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          <Button asChild variant="outline" size="lg" className="gap-2">
            <Link href="https://github.com/ESLAM-MK?tab=repositories" target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5" />
              View All Projects on GitHub
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
