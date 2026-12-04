"use client";

import { useState } from "react";
import { Building2, Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<null | "sent" | "error">(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("sent");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const contactMethods = [
    {
      icon: Building2,
      label: "Address",
      value: "Dept. of ICT, ICT Division, E-14/X, ICT Tower, Agargaon, Dhaka-1207, Bangladesh",
      link: "https://maps.google.com/?q=ICT+Division+Agargaon+Dhaka",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "(+88) 01939330099",
      link: "tel:+8801939330099",
    },
    {
      icon: Mail,
      label: "Email",
      value: "abu.kowsar@doict.gov.bd",
      link: "mailto:abu.kowsar@doict.gov.bd",
    },
  ];

  return (
    <section
      id="contact"
      className="py-28 px-4 bg-gradient-to-b from-background via-accent/5 to-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="eyebrow inline-block mb-5">09 — Contact</span>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Let's plan your next <em className="text-accent">launch</em>
          </h2>
          <p className="text-lg text-muted-foreground">
            Tell me about your project. I usually reply within 24 hours.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <a
              key={index}
              href={method.link}
              className="group p-6 border border-border rounded-xl bg-card hover:border-accent hover:bg-accent/5 transition-all duration-300 text-center hover:-translate-y-1"
            >
              <div className="mx-auto mb-4 w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                <method.icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
                {method.label}
              </h3>
              <p className="text-foreground font-semibold group-hover:text-accent transition-colors text-sm">
                {method.value}
              </p>
            </a>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6 order-2 md:order-1">
            <div className="p-6 border border-border rounded-xl bg-card">
              <h3 className="text-xl font-bold text-foreground mb-4">
                Technical Contact
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h6 className="font-semibold text-foreground mb-1">
                      Project Management & Technical Coordination Office:
                    </h6>
                    <p className="text-muted-foreground text-sm">
                      Dept. of Information & Communication Technology (DoICT)
                      <br />
ICT Division, Ministry of Posts, Telecommunications & ICT
<br />
Agargaon, Dhaka–1217, Bangladesh
                      
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h6 className="font-semibold text-foreground mb-1">
                      Technical Support & Project Coordination:
                    </h6>
                    <p className="text-muted-foreground text-sm">
                      <a href="tel:+8801939330099" className="hover:text-accent transition-colors">(+88) 01939 33 00 99</a>
                      <br />
                      <a href="tel:+8801710278760" className="hover:text-accent transition-colors">(+88) 01710 27 87 60</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h6 className="font-semibold text-foreground mb-1">
                      Official Project Communication:
                    </h6>
                    <p className="text-muted-foreground text-sm">
                      abu.kowsar@doict.gov.bd
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border border-accent/30 rounded-xl bg-accent/5">
              <h4 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2">
                <Clock className="w-5 h-5 text-accent" /> Response Time
              </h4>
              <p className="text-muted-foreground mb-3">
                I will respond to your queries within 24 hours.
              </p>
              <p className="text-sm text-muted-foreground">
                For urgent matters, please call directly.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 order-1 md:order-2"
          >
            <div>
              <h6 className="text-sm text-muted-foreground mb-2">
                Let's work together
              </h6>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Enter your Query details
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                Tell me about your challenge — I will respond within 24 hours.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                placeholder="Your name"
              />

              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                placeholder="Your email"
              />
            </div>

            <input
              type="text"
              required
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
              className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
              placeholder="Your Subject.."
            />

            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-none"
              placeholder="Your message..."
            ></textarea>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                type="submit"
                className="w-full h-12 px-6 bg-accent text-accent-foreground rounded-full font-semibold hover:opacity-90 disabled:opacity-60 transition-opacity"
                disabled={loading}
              >
                {loading ? "Sending…" : "Send Message"}
              </button>
              
              <button
                type="button"
                onClick={() => {
                  // Pre-fill form for hiring inquiry
                  setFormData({
                    ...formData,
                    subject: "Hiring Inquiry - Project Management Services",
                    message: "Hi Abu, I'm interested in hiring you for project management services. Please let me know your availability and rates."
                  });
                }}
                className="w-full h-12 px-6 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors"
              >
                Hire Me
              </button>
            </div>

            <p role="status" aria-live="polite" className={`text-sm text-center ${status === "sent" ? "text-emerald-600 dark:text-emerald-400" : status === "error" ? "text-destructive" : "text-muted-foreground"}`}>
              {status === "sent"
                ? "Thanks! Your message has been sent. I will reply within 24 hours."
                : status === "error"
                  ? "Sorry, the message could not be sent. Please email abu.kowsar@doict.gov.bd directly."
                  : "Your details are only used to reply to you."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
