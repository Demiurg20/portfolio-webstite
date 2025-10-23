"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Github, Instagram, Mail, ChevronDown } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function HeroSection() {
  const [typedText, setTypedText] = useState("")
  const languages = ["Python", "HTML", "CSS", "JavaScript"]
  const [currentLangIndex, setCurrentLangIndex] = useState(0)

  useEffect(() => {
    const currentLang = languages[currentLangIndex]
    let currentIndex = 0
    const typingInterval = setInterval(() => {
      if (currentIndex <= currentLang.length) {
        setTypedText(currentLang.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(typingInterval)
        setTimeout(() => {
          setCurrentLangIndex((prev) => (prev + 1) % languages.length)
        }, 2000)
      }
    }, 150)

    return () => clearInterval(typingInterval)
  }, [currentLangIndex])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col items-center text-center gap-8">
          {/* Profile Picture */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity animate-glow" />
            <Avatar className="relative w-32 h-32 md:w-40 md:h-40 border-4 border-primary/50">
              <AvatarImage src="/professional-young-developer-portrait.jpg" alt="Islambek Asylbekov" />
              <AvatarFallback className="text-4xl font-bold bg-gradient-to-br from-primary to-secondary text-primary-foreground">
                IA
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Name and Title */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-balance">ISLAMBEK ASYLBEKOV</h1>
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance">
              Computer Science Student | Python Developer | Educational Tech Enthusiast
            </p>
            <div className="flex items-center justify-center gap-2 text-base sm:text-lg md:text-xl font-mono text-primary">
              <span className="text-muted-foreground">{">"}</span>
              <span className="min-w-[120px] text-left">{typedText}</span>
              <span className="animate-pulse">|</span>
            </div>
          </div>

          {/* Intro Text */}
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl text-balance">
            17-year-old developer bridging science, technology, and art through code
          </p>

          {/* Location Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm sm:text-base">
            <div className="flex items-center gap-2 px-4 py-2 bg-accent rounded-full">
              <span className="text-2xl">🇰🇬</span>
              <span className="font-medium">Kyrgyz Republic</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-accent rounded-full">
              <span className="text-2xl">🇲🇾</span>
              <span className="font-medium">Malaysia</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
            <Button asChild size="lg" className="text-base font-semibold">
              <a href="#projects">View My Work</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base font-semibold bg-transparent">
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 mt-4">
            <Button asChild variant="ghost" size="icon" className="hover:text-primary hover:scale-110 transition-all">
              <a href="https://github.com/Demiurg20" target="_blank" rel="noopener noreferrer">
                <Github className="h-6 w-6" />
                <span className="sr-only">GitHub</span>
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" className="hover:text-primary hover:scale-110 transition-all">
              <a href="https://instagram.com/iqoshb" target="_blank" rel="noopener noreferrer">
                <Instagram className="h-6 w-6" />
                <span className="sr-only">Instagram</span>
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon" className="hover:text-primary hover:scale-110 transition-all">
              <a href="mailto:islamasylbekov1012@gmail.com">
                <Mail className="h-6 w-6" />
                <span className="sr-only">Email</span>
              </a>
            </Button>
          </div>

          {/* Scroll Indicator */}
          <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDown className="h-8 w-8 text-muted-foreground" />
          </a>
        </div>
      </div>
    </section>
  )
}
