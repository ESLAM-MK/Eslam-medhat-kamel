"use client"

import { useEffect, useRef, useState } from "react"
import { Briefcase, GraduationCap } from "lucide-react"

const experiences = [
  {
    type: "work",
    title: "MERN Stack Developer Intern",
    organization: "Information Technology Institute (ITI)",
    location: "On-site",
    date: "Jan 2026 - Present",
    description: "Full Stack web development internship focusing on MERN stack (MongoDB, Express.js, React, Node.js). Building real-world applications and gaining hands-on experience.",
  },
  {
    type: "work",
    title: "MEAN Stack Developer Intern",
    organization: "Information Technology Institute (ITI)",
    location: "Remote",
    date: "Sep 2024 - Oct 2024",
    description: "Developed an E-Commerce application with a team using Angular, TypeScript, and Bootstrap. Implemented components, services, and routing.",
  },
  {
    type: "work",
    title: "Digital Marketing Intern",
    organization: "Information Technology Institute (ITI)",
    location: "Remote",
    date: "Aug 2024 - Sep 2024",
    description: "Gained knowledge in digital marketing strategies, SEO, and online advertising techniques.",
  },
  {
    type: "work",
    title: "Flutter Developer Intern",
    organization: "Information Technology Institute (ITI)",
    location: "Remote",
    date: "Jul 2023 - Aug 2023",
    description: "Built a News App using Dart and Flutter framework. Learned mobile app development principles and state management.",
  },
  {
    type: "education",
    title: "Bachelor of Computer Engineering",
    organization: "Helwan University",
    location: "Cairo, Egypt",
    date: "Sep 2019 - May 2024",
    description: "Faculty of Engineering, Computer and Systems Department. Graduated with Very Good grade. Graduation project: Student Information Management System using MERN Stack.",
  },
]

export function ExperienceSection() {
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
    <section ref={sectionRef} id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Experience & Education
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />

            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative pl-20 pb-12 last:pb-0 transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                }`}
                style={{ transitionDelay: `${200 + index * 150}ms` }}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-6 w-5 h-5 rounded-full border-4 border-background ${
                    exp.type === "work" ? "bg-primary" : "bg-accent"
                  }`}
                />

                {/* Icon */}
                <div
                  className={`absolute left-0 w-12 h-12 rounded-full flex items-center justify-center ${
                    exp.type === "work"
                      ? "bg-primary/10 text-primary"
                      : "bg-accent/10 text-accent"
                  }`}
                >
                  {exp.type === "work" ? (
                    <Briefcase className="w-5 h-5" />
                  ) : (
                    <GraduationCap className="w-5 h-5" />
                  )}
                </div>

                {/* Content */}
                <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/30 transition-colors">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span
                      className={`px-2 py-0.5 text-xs font-medium rounded ${
                        exp.type === "work"
                          ? "bg-primary/10 text-primary"
                          : "bg-accent/10 text-accent"
                      }`}
                    >
                      {exp.date}
                    </span>
                    <span className="text-xs text-muted-foreground">{exp.location}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{exp.title}</h3>
                  <p className="text-sm font-medium text-primary mb-2">{exp.organization}</p>
                  <p className="text-sm text-muted-foreground">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
