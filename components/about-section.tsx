import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Code, Users, Globe } from "lucide-react"

export function AboutSection() {
  const stats = [
    { label: "Years of Experience", value: "2.5+", icon: Code },
    { label: "Languages Known", value: "4+", icon: Globe },
    { label: "Students Taught", value: "10+", icon: Users },
    { label: "Expected Graduation", value: "2026", icon: GraduationCap },
  ]

  return (
    <section id="about" className="py-20 md:py-32 bg-accent/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            A journey from Kyrgyz Republic to Malaysia, driven by passion for technology
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg hover:scale-105 transition-all duration-300 border-2 hover:border-primary"
            >
              <CardContent className="p-6 text-center">
                <stat.icon className="h-8 w-8 mx-auto mb-3 text-primary group-hover:scale-110 transition-transform" />
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground text-balance">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bio Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold">My Story</h3>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              I'm a 17-year-old Computer Science enthusiast from Kyrgyz Republic, currently pursuing my passion for
              technology at "Ala-Too" IT & Business College. As a mobility student, I've been immersing myself in the
              world of programming for 2.5 years, with a special focus on creating educational and interactive
              solutions.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              I believe in the power of technology to transform education and bridge creative expression with practical
              problem-solving. My goal is to develop solutions that make learning programming accessible and enjoyable
              for everyone, especially young learners taking their first steps into the digital world.
            </p>
          </div>

          <div className="space-y-6">
            <Card className="border-2 border-primary/50 hover:border-primary transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <GraduationCap className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xl font-bold mb-2">Education</h4>
                    <p className="text-muted-foreground mb-1">"Ala-Too" IT & Business College</p>
                    <p className="text-sm text-muted-foreground">Three-year Computer Science Program</p>
                    <p className="text-sm text-muted-foreground">Expected Graduation: 2026</p>
                    <p className="text-sm text-muted-foreground">Duration: 2.5 years (ongoing)</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-secondary/50 hover:border-secondary transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Users className="h-8 w-8 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xl font-bold mb-2">Experience</h4>
                    <p className="text-muted-foreground mb-1">Programming Tutor for Children</p>
                    <p className="text-sm text-muted-foreground">Internship/Teaching Experience</p>
                    <p className="text-sm text-muted-foreground italic mt-2">
                      "Empowering the next generation of coders through patient, engaging instruction"
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-chart-3/50 hover:border-chart-3 transition-colors">
              <CardContent className="p-6">
                <h4 className="text-xl font-bold mb-3">Philosophy</h4>
                <p className="text-muted-foreground leading-relaxed">
                  I'm driven by the intersection of education, technology, and creativity. My goal is to develop
                  solutions that make learning programming accessible and enjoyable for everyone.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
