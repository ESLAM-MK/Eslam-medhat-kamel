"use client"

import { useEffect, useRef, useState } from "react"

const frontendSkills = [
  { name: "HTML5" },
  { name: "CSS3" },
  { name: "JavaScript" },
  { name: "TypeScript" },
  { name: "React" },
  { name: "Angular" },
  { name: "Tailwind CSS" },
  { name: "Bootstrap" },
]

const backendSkills = [
  { name: "Node.js" },
  { name: "Express.js" },
  { name: "MongoDB" },
  { name: "RESTful APIs" },
  { name: "JWT Auth" },
  { name: "Mongoose" },
]

const tools = [
  "Git",
  "GitHub",
  "VS Code",
  "Postman",
  "npm",
  "Figma",
]

export function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Frontend Skills */}
          <div
            className={`transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
          >
            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Frontend Development
            </h3>
            <div className="space-y-4">
              {frontendSkills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-foreground">{skill.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Backend Skills */}
          <div
            className={`transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
          >
            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-accent rounded-full" />
              Backend Development
            </h3>
            <div className="space-y-4">
              {backendSkills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-foreground">{skill.name}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Tools */}
            <div className="mt-10">
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                Tools & Others
              </h3>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, index) => (
                  <span
                    key={tool}
                    className={`px-4 py-2 bg-card border border-border rounded-full text-sm font-medium text-muted-foreground hover:border-primary hover:text-primary transition-all cursor-default ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
                      }`}
                    style={{ transitionDelay: `${600 + index * 50}ms` }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
