"use client"

import { useState, useRef } from "react"
import emailjs from "@emailjs/browser"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, Github, Instagram, MapPin, Clock, Copy, Check, Loader2 } from "lucide-react"
import { toast } from "sonner"

export function ContactSection() {
  const [copied, setCopied] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [subject, setSubject] = useState("")
  const [contactMethod, setContactMethod] = useState("")
  const formRef = useRef<HTMLFormElement>(null)

  // функция копирования
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    setCopied(label)
    setTimeout(() => setCopied(null), 2000)
    toast.success("Copied!", {
      description: `${label} copied to clipboard`,
    })
  }

  // отправка письма через EmailJS
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    console.log({
      service: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      template: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
    })
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current!,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      )

      toast.success("Message Sent!", {
        description: "Thank you for reaching out. I'll get back to you within 24 hours.",
      })

      formRef.current?.reset()
      setSubject("")
      setContactMethod("")
    } catch (error) {
      console.error("[EmailJS error]:", error)
      toast.error("Failed to send message", {
        description: "Please try again later or contact me directly via email.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 md:py-32 bg-accent/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance">Get In Touch</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Got a project in mind? Or just want to chat about tech? I'm always excited to connect with fellow
            developers, potential clients, and curious minds.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl">Send Me a Message</CardTitle>
              <CardDescription>Fill out the form below and I'll get back to you soon</CardDescription>
            </CardHeader>
            <CardContent>
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input id="name" name="name" placeholder="Your name" required disabled={isSubmitting} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your.email@example.com"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                {/* Subject Select */}
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject *</Label>
                  <Select
                    value={subject}
                    onValueChange={(value) => setSubject(value)}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger id="subject">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="General Inquiry">General Inquiry</SelectItem>
                      <SelectItem value="Project Collaboration">Project Collaboration</SelectItem>
                      <SelectItem value="Tutoring Services">Tutoring Services</SelectItem>
                      <SelectItem value="Web Development">Web Development</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <input type="hidden" name="subject" value={subject} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget">Budget Range (Optional)</Label>
                  <Input id="budget" name="budget" placeholder="e.g., $500-$1000" disabled={isSubmitting} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project or inquiry..."
                    rows={5}
                    required
                    disabled={isSubmitting}
                  />
                </div>

                {/* Contact Method Select */}
                <div className="space-y-2">
                  <Label htmlFor="contact-method">Preferred Contact Method</Label>
                  <Select
                    value={contactMethod}
                    onValueChange={(value) => setContactMethod(value)}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger id="contact-method">
                      <SelectValue placeholder="Select preferred method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Email">Email</SelectItem>
                      <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                      <SelectItem value="Instagram DM">Instagram DM</SelectItem>
                    </SelectContent>
                  </Select>
                  <input type="hidden" name="contact-method" value={contactMethod} />
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info (без изменений) */}
          <div className="space-y-6">
            <Card className="border-2 border-primary/50 hover:border-primary transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  Email
                </CardTitle>
              </CardHeader>
              <CardContent>
                <button
                  onClick={() => copyToClipboard("islamasylbekov1012@gmail.com", "Email")}
                  className="flex items-center justify-between w-full p-3 bg-accent rounded-lg hover:bg-accent/70 transition-colors group"
                >
                  <span className="font-mono text-sm">islamasylbekov1012@gmail.com</span>
                  {copied === "Email" ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                  )}
                </button>
              </CardContent>
            </Card>

            <Card className="border-2 border-secondary/50 hover:border-secondary transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-secondary" />
                  Phone Numbers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <button
                  onClick={() => copyToClipboard("+996 553 388 308", "Kyrgyz number")}
                  className="flex items-center justify-between w-full p-3 bg-accent rounded-lg hover:bg-accent/70 transition-colors group"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🇰🇬</span>
                    <span className="font-mono text-sm">+996 553 388 308</span>
                  </div>
                  {copied === "Kyrgyz number" ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4 text-muted-foreground group-hover:text-secondary" />
                  )}
                </button>
                <button
                  onClick={() => copyToClipboard("+60 116 281 6819", "Malaysia number")}
                  className="flex items-center justify-between w-full p-3 bg-accent rounded-lg hover:bg-accent/70 transition-colors group"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🇲🇾</span>
                    <span className="font-mono text-sm">+60 116 281 6819</span>
                  </div>
                  {copied === "Malaysia number" ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4 text-muted-foreground group-hover:text-secondary" />
                  )}
                </button>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle>Social Media</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button asChild variant="outline" className="w-full justify-start gap-3 bg-transparent" size="lg">
                  <a href="https://github.com/Demiurg20" target="_blank" rel="noopener noreferrer">
                    <Github className="h-5 w-5" />
                    <span>View My Code on GitHub</span>
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start gap-3 bg-transparent" size="lg">
                  <a href="https://instagram.com/iqoshb" target="_blank" rel="noopener noreferrer">
                    <Instagram className="h-5 w-5" />
                    <span>Follow My Journey @iqoshb</span>
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Location
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-xl">🇰🇬</span>
                  <span>Primary: Kyrgyz Republic</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-xl">🇲🇾</span>
                  <span>Current: Malaysia (Mobility Student)</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-chart-3/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-chart-3" />
                  Response Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Usually responds within <span className="font-bold text-foreground">24 hours</span>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
