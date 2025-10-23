import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink, Rocket } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "Interactive Learning Platform",
      description:
        "Educational web app designed to make learning programming fun and engaging for students of all ages.",
      status: "Coming Soon",
      tags: ["React", "Python", "Education"],
      image: "/educational-platform-interface.png",
    },
    {
      title: "Python Automation Suite",
      description:
        "Collection of productivity scripts for automating common development and system administration tasks.",
      status: "In Development",
      tags: ["Python", "Automation", "CLI"],
      image: "/python-automation-scripts-terminal.jpg",
    },
    {
      title: "Portfolio Template Generator",
      description:
        "Web development tool that helps developers quickly create beautiful, responsive portfolio websites.",
      status: "Planned",
      tags: ["JavaScript", "HTML", "CSS"],
      image: "/portfolio-website-template-generator.jpg",
    },
    {
      title: "Kids Coding Game",
      description:
        "Interactive game that teaches children fundamental programming concepts through play and exploration.",
      status: "Concept Stage",
      tags: ["Python", "Game Dev", "Education"],
      image: "/kids-coding-game-colorful-interface.jpg",
    },
    {
      title: "Data Visualization Dashboard",
      description: "Python-based dashboard for visualizing complex data sets with interactive charts and graphs.",
      status: "Coming Q1 2026",
      tags: ["Python", "Data Viz", "Web"],
      image: "/data-dashboard-charts.png",
    },
    {
      title: "Personal Blog Platform",
      description: "Full-stack blogging platform with markdown support, comments, and social sharing features.",
      status: "Planned",
      tags: ["Full Stack", "React", "Node.js"],
      image: "/modern-blog-platform.png",
    },
  ]

  return (
    <section id="projects" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Rocket className="h-8 w-8 text-primary animate-bounce" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance">Building Amazing Things</h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6 text-balance">
            Projects Coming Soon! Currently working on exciting new ideas
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" variant="outline">
              <a href="https://github.com/Demiurg20" target="_blank" rel="noopener noreferrer" className="gap-2">
                <Github className="h-5 w-5" />
                View GitHub Profile
              </a>
            </Button>
            <Button asChild size="lg">
              <a href="#contact">Have a Project Idea? Let's Collaborate!</a>
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 hover:border-primary overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3">
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                    {project.status}
                  </span>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-balance">{project.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 gap-2 bg-transparent" disabled>
                    <Github className="h-4 w-4" />
                    Code
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 gap-2 bg-transparent" disabled>
                    <ExternalLink className="h-4 w-4" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto border-2 border-primary/50">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Currently Working On...</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                I'm actively developing several exciting projects that combine education, automation, and web
                development. Stay tuned for updates, or reach out if you'd like to collaborate on something amazing!
              </p>
              <Button asChild size="lg">
                <a href="#contact">Let's Build Together</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
