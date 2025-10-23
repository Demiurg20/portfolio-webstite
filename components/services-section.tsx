import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code, Globe, Zap, Lightbulb, GraduationCap } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Code,
      title: "Python Software Development",
      description:
        "Custom Python applications and scripts tailored to your needs. From automation tools to data processing solutions, I bring your ideas to life with clean, efficient code.",
      idealFor: "Small businesses, startups, educational institutions, personal projects",
      color: "text-blue-500",
    },
    {
      icon: Globe,
      title: "Simple Web Design & Development",
      description:
        "Modern, responsive websites built with HTML, CSS, and JavaScript. Perfect for portfolios, small business sites, and landing pages that make an impact.",
      idealFor: "Personal brands, small businesses, student projects, event pages",
      color: "text-orange-500",
    },
    {
      icon: Zap,
      title: "Automation Scripts & Tools",
      description:
        "Streamline your workflow with custom automation scripts. From file management to server tasks using SSH scripts, I help eliminate repetitive work.",
      idealFor: "Developers, system administrators, small teams, content creators",
      color: "text-green-500",
    },
    {
      icon: Lightbulb,
      title: "Educational & Interactive Projects",
      description:
        "Combining science, technology, and art to create engaging learning experiences. Interactive applications and tools that make education fun and accessible.",
      idealFor: "Educational institutions, tutoring centers, EdTech startups, teachers",
      color: "text-purple-500",
    },
    {
      icon: GraduationCap,
      title: "Programming Tutoring for Beginners",
      description:
        "Patient, personalized programming instruction for children and beginners. Making coding concepts accessible and enjoyable with hands-on learning approaches.",
      idealFor: "Children, beginners, parents seeking quality tech education for kids",
      color: "text-pink-500",
    },
  ]

  return (
    <section id="services" className="py-20 md:py-32 bg-accent/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance">Services I Offer</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Whether you need a sleek website, a smart Python script, or want to learn coding from scratch, I've got you
            covered
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 hover:border-primary"
            >
              <CardHeader>
                <div
                  className={`w-14 h-14 rounded-lg bg-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${service.color}`}
                >
                  <service.icon className="h-7 w-7" />
                </div>
                <CardTitle className="text-xl text-balance">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm font-semibold text-muted-foreground mb-2">Ideal For:</p>
                  <p className="text-sm text-muted-foreground">{service.idealFor}</p>
                </div>
                <Button
                  asChild
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                >
                  <a href="#contact">Learn More</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
