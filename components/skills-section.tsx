"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code, Wrench, Lightbulb, Users } from "lucide-react"

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("all")

  const skillCategories = [
    { id: "all", label: "All Skills", icon: Code },
    { id: "languages", label: "Languages", icon: Code },
    { id: "tools", label: "Tools", icon: Wrench },
    { id: "technical", label: "Technical", icon: Lightbulb },
    { id: "soft", label: "Soft Skills", icon: Users },
  ]

  const skills = [
    { name: "Python", level: 90, category: "languages", color: "bg-blue-500" },
    { name: "HTML", level: 75, category: "languages", color: "bg-orange-500" },
    { name: "CSS", level: 75, category: "languages", color: "bg-blue-400" },
    { name: "JavaScript", level: 65, category: "languages", color: "bg-yellow-500" },
    { name: "VS Code", level: 85, category: "tools", color: "bg-blue-600" },
    { name: "IntelliJ IDEA", level: 70, category: "tools", color: "bg-purple-600" },
    { name: "GitHub", level: 80, category: "tools", color: "bg-gray-700" },
    { name: "Git", level: 75, category: "tools", color: "bg-red-500" },
    { name: "SSH Scripts", level: 70, category: "technical", color: "bg-green-600" },
    { name: "Web Development", level: 75, category: "technical", color: "bg-indigo-500" },
    { name: "Automation", level: 80, category: "technical", color: "bg-teal-500" },
    { name: "Algorithm Design", level: 65, category: "technical", color: "bg-pink-500" },
    { name: "Teaching & Tutoring", level: 85, category: "soft", color: "bg-amber-500" },
    { name: "Problem Solving", level: 80, category: "soft", color: "bg-cyan-500" },
    { name: "Communication", level: 75, category: "soft", color: "bg-violet-500" },
  ]

  const filteredSkills = activeCategory === "all" ? skills : skills.filter((skill) => skill.category === activeCategory)

  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance">Skills & Expertise</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            A diverse toolkit built through dedication and continuous learning
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {skillCategories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              onClick={() => setActiveCategory(category.id)}
              className="gap-2"
            >
              <category.icon className="h-4 w-4" />
              {category.label}
            </Button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl hover:scale-105 transition-all duration-300 border-2 hover:border-primary"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold">{skill.name}</h3>
                  <span className="text-sm font-bold text-primary">{skill.level}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full ${skill.color} rounded-full transition-all duration-1000 ease-out group-hover:animate-pulse`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
