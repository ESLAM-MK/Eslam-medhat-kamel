"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, Briefcase, Code2, Rocket } from "lucide-react"

export function AboutSection() {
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

  const highlights = [
    {
      icon: GraduationCap,
      title: "Education",
      description: "B.Sc. Computer Engineering from Helwan University with Very Good grade",
    },
    {
      icon: Briefcase,
      title: "Experience",
      description: "Currently completing MERN Stack internship at ITI",
    },
    {
      icon: Code2,
      title: "Expertise",
      description: "Full Stack Development with React, Node.js, Angular, and MongoDB",
    },
    {
      icon: Rocket,
      title: "Goal",
      description: "Building impactful web projects with clean, performant code",
    },
  ]

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-20 bg-card"
    >
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto">
          <p
            className={`text-lg text-muted-foreground leading-relaxed mb-12 text-center transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            I graduated from Faculty of Engineering, Helwan University, Computer and Systems Department 
            as a Full Stack Web Developer. I&apos;m passionate about creating responsive, user-friendly 
            web interfaces and building robust backend systems. Currently completing a Full Stack MERN 
            internship at the Information Technology Institute (ITI), where I&apos;m gaining hands-on 
            experience in modern web development practices.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className={`flex items-start gap-4 p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg group ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
