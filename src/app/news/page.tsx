"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Calendar, Clock } from "lucide-react";
import ImageLightbox from "@/components/image-lightbox";
import Footer from "@/components/footer";
import Header from "@/components/header";

// Import blog images
import blog1 from "@/assets/images/blog/blog/blog1.jpg";
import blog2 from "@/assets/images/blog/blog/blog2.png";
import blog3 from "@/assets/images/blog/blog/blog3.png";
import embassyIct from "@/assets/images/blog/blog/embassy-ict-officer.webp";
import stemAi from "@/assets/images/blog/blog/stem-ai-education.webp";
import digitalTransformation from "@/assets/images/blog/blog/digital-transformation.png";

export default function News() {
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    imageSrc: string;
    imageAlt: string;
  }>({
    isOpen: false,
    imageSrc: "",
    imageAlt: "",
  });

  const allNews = [
    {
      id: 1,
      title: "Khoj is an AI-based fact-checking website",
      excerpt: "When you ask Khoj to verify something, it first collects information from the internet, social media, news archives, and multimedia sources.",
      fullContent: "Khoj represents a revolutionary approach to combating misinformation in the digital age. This AI-powered fact-checking platform leverages advanced natural language processing and machine learning algorithms to verify claims across multiple sources. The system automatically crawls through vast databases of verified information, cross-references claims with authoritative sources, and provides users with comprehensive fact-check reports. What sets Khoj apart is its ability to process Bengali content with high accuracy, making it the first of its kind for Bangla-speaking communities.",
      category: "Technology",
      date: "30 Nov, 2025",
      readTime: "5 min read",
      image: blog1,
      icon: "🌐",
      color: "bg-primary",
      author: "Engr Abu Kowsar",
      tags: ["AI", "Fact-checking", "Bengali", "Technology"]
    },
    {
      id: 2,
      title: "ICT-Learning is an international forum for the presentation and discussion of recent advances",
      excerpt: "Exploring the latest innovations in Information and Communication Technology through collaborative learning platforms and knowledge sharing forums.",
      fullContent: "The ICT-Learning international forum serves as a premier platform for researchers, educators, and industry professionals to share cutting-edge developments in information and communication technology. This year's forum focuses on emerging trends such as artificial intelligence in education, blockchain applications in learning management systems, and the integration of virtual reality in remote learning environments. The forum brings together thought leaders from over 50 countries to discuss practical implementations and future directions of ICT in education.",
      category: "Education",
      date: "28 Sep, 2024",
      readTime: "7 min read",
      image: blog2,
      icon: "📱",
      color: "bg-accent",
      author: "Dr. Sarah Ahmed",
      tags: ["Education", "ICT", "Learning", "Innovation"]
    },
    {
      id: 3,
      title: "'Smart Haat' for safe purchase and sale of sacrificial animals",
      excerpt: "Revolutionary digital platform transforming traditional livestock markets with technology-driven solutions for secure and transparent transactions.",
      fullContent: "Smart Haat represents a paradigm shift in traditional livestock trading, particularly during religious festivals. This innovative digital platform ensures transparency, fair pricing, and animal welfare standards while maintaining the cultural significance of traditional markets. The system includes features such as digital certificates for animal health, blockchain-based transaction records, GPS tracking for delivery, and integrated payment systems. The platform has successfully reduced fraud by 85% and improved farmer income by providing direct access to consumers.",
      category: "Innovation",
      date: "15 Jul, 2024",
      readTime: "6 min read",
      image: blog3,
      icon: "🚀",
      color: "bg-primary",
      author: "Mohammad Rahman",
      tags: ["Innovation", "Agriculture", "Digital Platform", "Blockchain"]
    },
    {
      id: 4,
      title: "Why Every Embassy Needs an ICT Officer (Technical and Economical point of view)",
      excerpt: "Diplomacy has moved into the network layer. Trade, services, labour, crime and influence now travel over fibre and satellite, and every Bangladeshi mission abroad now needs a dedicated ICT officer.",
      fullContent: "A modern embassy is, functionally, a data-processing entity: its consular section handles biometrics, e-passport enrolment, identity verification and attestations for Bangladeshi citizens. This article makes the case for a dedicated ICT officer in every mission with a dual mandate. Inwardly, the officer owns the mission's networks, consular systems, security baseline and incident response, coordinating with the national CERT. Outwardly, the officer advances Bangladesh's digital economy abroad: promoting IT and ITES exports, supporting freelancers, attracting technology investment and representing the country in technical forums.",
      category: "GovTech",
      date: "9 Sep, 2026",
      readTime: "5 min read",
      image: embassyIct,
      icon: "🏛️",
      color: "bg-primary",
      author: "Engr Abu Kowsar",
      tags: ["Diplomacy","ICT","Digital Economy","Cybersecurity"],
      url: "https://medium.com/@m.a.kowsar/why-every-embassy-needs-an-ict-officer-technical-and-economical-point-of-view-5f3ff337b7a8"
    },
    {
      id: 5,
      title: "Expanding STEM and AI education in Bangladesh: New hope for solving unemployment",
      excerpt: "Expanding science, technology, engineering, mathematics and AI education is being seen as a potential answer to Bangladesh's rising unemployment, especially among educated youth.",
      fullContent: "Unemployment among educated young people in Bangladesh runs far above the national average, driven by skill gaps and weak links between education and the labour market. This article looks at the BBS unemployment picture, why STEM and AI skills matter in the Fourth Industrial Revolution, and the government and private initiatives (ICT education, digital labs, coding and project-based learning) that can prepare young people for jobs and entrepreneurship at home and abroad.",
      category: "Education",
      date: "4 Feb, 2025",
      readTime: "6 min read",
      image: stemAi,
      icon: "🎓",
      color: "bg-accent",
      author: "Engr Abu Kowsar",
      tags: ["STEM","AI","Education","Employment"],
      url: "https://medium.com/@m.a.kowsar/expanding-stem-and-ai-education-in-bangladesh-new-hope-for-solving-unemployment-d995cc5a3de5"
    },
    {
      id: 6,
      title: "Digital Transformation in Government Services",
      excerpt: "How governments can move public services online, putting citizens first with simpler processes, shared digital infrastructure and secure, data-driven delivery.",
      fullContent: "Digital transformation in government is not only about putting forms online. It means redesigning public services around the citizen, simplifying processes, connecting systems across agencies and using data to make better decisions. This article looks at what it takes to deliver digital public services that are accessible, secure and trusted, and the leadership, skills and infrastructure that make that change last.",
      category: "GovTech",
      date: "4 Dec, 2026",
      readTime: "5 min read",
      image: digitalTransformation,
      icon: "🏢",
      color: "bg-accent",
      author: "Engr Abu Kowsar",
      tags: ["GovTech","Digital Transformation","Public Services","E-Government"],
      url: "https://medium.com/@m.a.kowsar/digital-transformation-in-government-services-fefd2f0edb7d"
    }
  ];

  const categories = ["All", ...Array.from(new Set(allNews.map((n) => n.category)))];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedArticle, setSelectedArticle] = useState<typeof allNews[0] | null>(null);

  const filteredNews = selectedCategory === "All" 
    ? allNews 
    : allNews.filter(article => article.category === selectedCategory);

  const handleImageClick = (imageSrc: string, imageAlt: string) => {
    setLightboxState({
      isOpen: true,
      imageSrc,
      imageAlt,
    });
  };

  const handleCloseLightbox = () => {
    setLightboxState({
      ...lightboxState,
      isOpen: false,
    });
  };


  if (selectedArticle) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-background">
          {/* Article Header */}
          <div className="bg-gradient-to-br from-background via-background to-accent/5 py-12">
            <div className="max-w-4xl mx-auto px-4">
              <Link 
                href="/news" 
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to News
              </Link>
              
              <div className="mb-6">
                <span className={`inline-block px-3 py-1 rounded-full text-primary-foreground text-sm font-medium mb-4 ${selectedArticle.color}`}>
                  {selectedArticle.category}
                </span>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {selectedArticle.title}
                </h1>
                <div className="flex items-center gap-6 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{selectedArticle.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{selectedArticle.readTime}</span>
                  </div>
                  <span>By {selectedArticle.author}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="py-12">
            <div className="max-w-4xl mx-auto px-4">
              <div className="mb-8">
                <Image
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  width={800}
                  height={400}
                  className="w-full h-64 md:h-96 object-cover rounded-xl"
                />
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
                  {selectedArticle.excerpt}
                </p>
                <div className="text-foreground leading-relaxed">
                  {selectedArticle.fullContent.split('. ').map((sentence, index) => (
                    <p key={index} className="mb-4">
                      {sentence}{sentence.endsWith('.') ? '' : '.'}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-border">
                <div className="flex flex-wrap gap-2">
                  {selectedArticle.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                {selectedArticle.url && (
                  <a
                    href={selectedArticle.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 h-12 px-7 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Read the full article on Medium <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background">
        {/* Header */}
        <section className="relative overflow-hidden border-b border-border">
          <div aria-hidden className="absolute inset-0 grid-paper [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-24 grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow mb-5">Writing &amp; news</p>
              <h1 className="text-5xl md:text-7xl leading-[0.98] text-foreground">
                Notes on GovTech, AI and <em className="text-accent">delivery</em>.
              </h1>
            </div>
            <p className="lg:col-span-4 text-lg text-muted-foreground leading-relaxed">
              Updates and perspectives from the programmes I lead: fact-checking, digital public
              services, cyber safety and project management.
            </p>
          </div>
        </section>

        {/* Filter Categories */}
        <div className="py-8 bg-background border-b">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* News Grid */}
        <div className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredNews.map((article) => (
                <article
                  key={article.id}
                  className="group relative bg-card border border-border rounded-xl overflow-hidden hover:border-accent transition-all hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-2 cursor-pointer"
                  onClick={() => setSelectedArticle(article)}
                >
                  <div className="relative h-48 bg-gradient-to-br from-accent/10 to-accent/5 overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-white text-xs font-medium ${article.color}`}>
                        {article.category}
                      </span>
                    </div>
                    <div className={`absolute -bottom-6 -right-6 w-20 h-20 ${article.color} rounded-2xl flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-transform duration-300`}>
                      <span className="text-3xl transform -rotate-12 group-hover:rotate-0 transition-transform duration-300">
                        {article.icon}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors mb-2">
                      {article.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ImageLightbox
        isOpen={lightboxState.isOpen}
        imageSrc={lightboxState.imageSrc}
        imageAlt={lightboxState.imageAlt}
        onClose={handleCloseLightbox}
      />
      
      <Footer />
    </>
  );
}