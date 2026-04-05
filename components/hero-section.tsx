"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Profile Image */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
            }`}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl">
              <Image
                src="/images/profile.jpg"
                alt="Eslam Medhat Kamel"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
            <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-lg">
              <span className="text-primary-foreground text-xs font-bold text-center leading-tight">
                MERN<br />Stack
              </span>
            </div>
          </div>

          {/* Content */}
          <div
            className={`flex-1 text-center lg:text-left transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
            }`}
          >
            <div className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground mb-4">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Cairo, Egypt</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
              Hi, I&apos;m{" "}
              <span className="text-primary">Eslam Medhat</span>
            </h1>

            <h2 className="text-xl md:text-2xl text-muted-foreground mb-6">
              Full Stack Web Developer
            </h2>

            <p className="text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Passionate about building responsive and user-friendly web interfaces. 
              Skilled in HTML5, CSS3, JavaScript, React, Angular, Node.js, and the MERN stack. 
              Focused on clean code, performance optimization, and creating engaging user experiences.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8">
              <Button asChild size="lg" className="gap-2">
                <Link href="#projects">
                  View My Work
                  <ArrowDown className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#contact">Get In Touch</Link>
              </Button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-4">
              <Link
                href="https://github.com/ESLAM-MK"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary transition-all hover:scale-110"
              >
                <Github className="w-5 h-5" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/eslam-medhat-4abb4529a/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary transition-all hover:scale-110"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link
                href="mailto:eslammedhat772@gmail.com"
                className="p-3 rounded-full bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary transition-all hover:scale-110"
              >
                <Mail className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-muted-foreground" />
      </div>
    </section>
  )
}
