"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Mail, Phone, MapPin, Award, BookOpen, Briefcase, GraduationCap } from "lucide-react"

export default function Home() {
  const [activeSection, setActiveSection] = useState("about")

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-lg font-semibold text-foreground">Dr. Sarah Mitchell</h1>
              <p className="text-sm text-muted-foreground">Internal Medicine Physician</p>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("about")}
                className={`text-sm transition-colors ${
                  activeSection === "about" ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("education")}
                className={`text-sm transition-colors ${
                  activeSection === "education"
                    ? "text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Education
              </button>
              <button
                onClick={() => scrollToSection("experience")}
                className={`text-sm transition-colors ${
                  activeSection === "experience"
                    ? "text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Experience
              </button>
              <button
                onClick={() => scrollToSection("publications")}
                className={`text-sm transition-colors ${
                  activeSection === "publications"
                    ? "text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Publications
              </button>
              <Button onClick={() => scrollToSection("appointment")} size="sm">
                Book Appointment
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-sm text-muted-foreground mb-4">Good day</p>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
                Compassionate care focused on your health and wellbeing
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Board-certified internal medicine physician with over 15 years of experience in preventive health,
                chronic disease management, and patient-centered care. I believe in building lasting relationships with
                my patients through comprehensive, evidence-based medicine.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button onClick={() => scrollToSection("appointment")} size="lg">
                  Schedule Consultation
                </Button>
                <Button onClick={() => scrollToSection("about")} variant="outline" size="lg">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-muted">
                <img
                  src="/professional-doctor-portrait.png"
                  alt="Dr. Sarah Mitchell"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-xl p-6 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">15+</p>
                    <p className="text-sm text-muted-foreground">Years Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <h3 className="text-3xl font-bold text-foreground mb-6">About</h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I am a board-certified internal medicine physician dedicated to providing comprehensive, personalized
                healthcare. My practice philosophy centers on preventive medicine, early intervention, and building
                strong doctor-patient relationships.
              </p>
              <p>
                Throughout my career, I have specialized in managing complex chronic conditions including diabetes,
                hypertension, and cardiovascular disease. I believe in empowering patients through education and
                collaborative decision-making.
              </p>
              <p>
                Beyond clinical practice, I am actively involved in medical research and education. I regularly
                contribute to peer-reviewed journals and mentor medical students and residents.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-6 mt-12">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary mt-1" />
                <div>
                  <p className="text-sm font-medium text-foreground">Email</p>
                  <p className="text-sm text-muted-foreground">dr.mitchell@clinic.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary mt-1" />
                <div>
                  <p className="text-sm font-medium text-foreground">Phone</p>
                  <p className="text-sm text-muted-foreground">(555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-1" />
                <div>
                  <p className="text-sm font-medium text-foreground">Location</p>
                  <p className="text-sm text-muted-foreground">San Francisco, CA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-3 mb-12">
            <GraduationCap className="w-8 h-8 text-primary" />
            <h3 className="text-3xl font-bold text-foreground">Education & Training</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-1">Doctor of Medicine (M.D.)</h4>
                  <p className="text-sm text-primary font-medium">Harvard Medical School</p>
                </div>
                <span className="text-sm text-muted-foreground">2005 - 2009</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Graduated with honors. Thesis on preventive cardiology and lifestyle interventions.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-1">Internal Medicine Residency</h4>
                  <p className="text-sm text-primary font-medium">Johns Hopkins Hospital</p>
                </div>
                <span className="text-sm text-muted-foreground">2009 - 2012</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Chief Resident in final year. Specialized training in hospital medicine and critical care.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-1">Bachelor of Science</h4>
                  <p className="text-sm text-primary font-medium">Stanford University</p>
                </div>
                <span className="text-sm text-muted-foreground">2001 - 2005</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Biology major with honors. Undergraduate research in molecular biology and genetics.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-1">Board Certification</h4>
                  <p className="text-sm text-primary font-medium">American Board of Internal Medicine</p>
                </div>
                <span className="text-sm text-muted-foreground">2012</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Board certified in Internal Medicine. Recertified in 2022 with distinction.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-3 mb-12">
            <Briefcase className="w-8 h-8 text-primary" />
            <h3 className="text-3xl font-bold text-foreground">Professional Experience</h3>
          </div>
          <div className="space-y-8">
            <div className="border-l-2 border-primary pl-6">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="text-xl font-semibold text-foreground">Senior Physician</h4>
                  <p className="text-primary font-medium">UCSF Medical Center</p>
                </div>
                <span className="text-sm text-muted-foreground">2018 - Present</span>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Lead physician for internal medicine department. Oversee patient care, mentor junior physicians, and
                contribute to clinical research initiatives.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full">Patient Care</span>
                <span className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full">Clinical Research</span>
                <span className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full">Medical Education</span>
              </div>
            </div>

            <div className="border-l-2 border-muted-foreground/30 pl-6">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="text-xl font-semibold text-foreground">Attending Physician</h4>
                  <p className="text-primary font-medium">Stanford Health Care</p>
                </div>
                <span className="text-sm text-muted-foreground">2012 - 2018</span>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Provided comprehensive internal medicine care. Developed specialized programs for chronic disease
                management and preventive health.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-3 py-1 bg-muted text-muted-foreground rounded-full">
                  Chronic Disease Management
                </span>
                <span className="text-xs px-3 py-1 bg-muted text-muted-foreground rounded-full">
                  Preventive Medicine
                </span>
              </div>
            </div>

            <div className="border-l-2 border-muted-foreground/30 pl-6">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="text-xl font-semibold text-foreground">Clinical Fellow</h4>
                  <p className="text-primary font-medium">Massachusetts General Hospital</p>
                </div>
                <span className="text-sm text-muted-foreground">2012 - 2013</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Advanced training in hospital medicine and acute care. Participated in clinical trials and research
                studies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-3 mb-12">
            <BookOpen className="w-8 h-8 text-primary" />
            <h3 className="text-3xl font-bold text-foreground">Selected Publications</h3>
          </div>
          <div className="grid gap-6">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <h4 className="text-lg font-semibold text-foreground mb-2">
                Preventive Strategies in Cardiovascular Disease: A Comprehensive Review
              </h4>
              <p className="text-sm text-muted-foreground mb-3">
                Mitchell, S., Johnson, R., & Chen, L. (2023). Journal of Internal Medicine, 45(3), 234-256.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                A systematic review of evidence-based preventive interventions for cardiovascular disease, including
                lifestyle modifications and pharmacological approaches.
              </p>
              <Button variant="outline" size="sm">
                View Publication
              </Button>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <h4 className="text-lg font-semibold text-foreground mb-2">
                Patient-Centered Approaches to Diabetes Management
              </h4>
              <p className="text-sm text-muted-foreground mb-3">
                Mitchell, S., & Anderson, K. (2022). American Journal of Medicine, 135(8), 892-905.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Exploring the effectiveness of personalized treatment plans and patient education in improving diabetes
                outcomes and quality of life.
              </p>
              <Button variant="outline" size="sm">
                View Publication
              </Button>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <h4 className="text-lg font-semibold text-foreground mb-2">
                The Role of Telemedicine in Modern Internal Medicine Practice
              </h4>
              <p className="text-sm text-muted-foreground mb-3">
                Mitchell, S., et al. (2021). New England Journal of Medicine, 384(12), 1145-1158.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Analysis of telemedicine adoption and its impact on patient access, satisfaction, and clinical outcomes
                in internal medicine.
              </p>
              <Button variant="outline" size="sm">
                View Publication
              </Button>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <h4 className="text-lg font-semibold text-foreground mb-2">
                Hypertension Management: Current Guidelines and Future Directions
              </h4>
              <p className="text-sm text-muted-foreground mb-3">
                Mitchell, S., & Williams, T. (2020). Circulation, 142(15), 1456-1472.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Comprehensive review of current hypertension management guidelines and emerging therapeutic strategies.
              </p>
              <Button variant="outline" size="sm">
                View Publication
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Appointment Section */}
      <section id="appointment" className="py-20 bg-muted/30">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-3 mb-6">
            <Calendar className="w-8 h-8 text-primary" />
            <h3 className="text-3xl font-bold text-foreground">Book an Appointment</h3>
          </div>
          <p className="text-muted-foreground mb-8">
            Schedule a consultation to discuss your health concerns. I look forward to partnering with you on your
            healthcare journey.
          </p>
          <Card className="p-8">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john.doe@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="(555) 123-4567" />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="date">Preferred Date</Label>
                  <Input id="date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Preferred Time</Label>
                  <Input id="time" type="time" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reason">Reason for Visit</Label>
                <Textarea
                  id="reason"
                  placeholder="Please describe your health concerns or reason for consultation..."
                  rows={4}
                />
              </div>
              <Button type="submit" size="lg" className="w-full">
                Request Appointment
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                We will contact you within 24 hours to confirm your appointment.
              </p>
            </form>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <p className="text-sm text-muted-foreground">© 2025 Dr. Sarah Mitchell. All rights reserved.</p>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </a>
              <a
                href="mailto:dr.mitchell@clinic.com"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
