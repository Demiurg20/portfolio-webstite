import { Github, Instagram, Mail, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    navigation: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Services", href: "#services" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
    services: [
      { label: "Python Development", href: "#services" },
      { label: "Web Development", href: "#services" },
      { label: "Automation Scripts", href: "#services" },
      { label: "Educational Projects", href: "#services" },
      { label: "Programming Tutoring", href: "#services" },
    ],
  }

  return (
    <footer className="bg-accent/50 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About Column */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Islambek Asylbekov</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              17-year-old Computer Science student and developer from Kyrgyz Republic, currently studying in Malaysia.
              Passionate about education, technology, and creating meaningful solutions.
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xl">🇰🇬</span>
              <span className="text-xl">🇲🇾</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.navigation.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Connect</h3>
            <div className="space-y-3">
              <a
                href="mailto:islamasylbekov1012@gmail.com"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span className="text-xs">islamasylbekov1012@gmail.com</span>
              </a>
              <div className="flex items-center gap-2">
                <Button
                  asChild
                  variant="ghost"
                  size="icon"
                  className="hover:text-primary hover:scale-110 transition-all"
                >
                  <a href="https://github.com/Demiurg20" target="_blank" rel="noopener noreferrer">
                    <Github className="h-5 w-5" />
                    <span className="sr-only">GitHub</span>
                  </a>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  size="icon"
                  className="hover:text-primary hover:scale-110 transition-all"
                >
                  <a href="https://instagram.com/iqoshb" target="_blank" rel="noopener noreferrer">
                    <Instagram className="h-5 w-5" />
                    <span className="sr-only">Instagram</span>
                  </a>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  size="icon"
                  className="hover:text-primary hover:scale-110 transition-all"
                >
                  <a href="mailto:islamasylbekov1012@gmail.com">
                    <Mail className="h-5 w-5" />
                    <span className="sr-only">Email</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center sm:text-left">
              © {currentYear} Islambek Asylbekov. All Rights Reserved.
            </p>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> and Python
            </p>
          </div>
        </div>

        {/* Back to Top Button */}
        <div className="mt-8 text-center">
          <Button asChild variant="outline" size="sm">
            <a href="#home">Back to Top ↑</a>
          </Button>
        </div>
      </div>
    </footer>
  )
}
