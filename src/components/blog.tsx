/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import ImageLightbox from "./image-lightbox";
import blog1 from "@/assets/images/blog/blog/blog1.jpg";
import blog2 from "@/assets/images/blog/blog/blog2.png";
import blog3 from "@/assets/images/blog/blog/blog3.png";
import embassyIct from "@/assets/images/blog/blog/embassy-ict-officer.webp";
import stemAi from "@/assets/images/blog/blog/stem-ai-education.webp";
import digitalTransformation from "@/assets/images/blog/blog/digital-transformation.png";
import Image from "next/image";

export default function Blog() {
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    imageSrc: string;
    imageAlt: string;
  }>({
    isOpen: false,
    imageSrc: "",
    imageAlt: "",
  });

  const blogPosts = [
    {
      id: 1,
      title:
        "Khoj: an AI-based fact-checking website",
      excerpt:
        "When you ask Khoj to verify something, it first collects information from the internet, social media, news archives and multimedia sources.",
      category: "Technology",
      date: "30 Nov, 2025",
      readTime: "5 min read",
      image: blog1,
      icon: "🌐",
      color: "bg-accent",
    },
    {
      id: 2,
      title:
        "ICT-Learning is an international forum for the presentation and discussion of recent advances",
      excerpt:
        "Exploring the latest innovations in Information and Communication Technology through collaborative learning platforms and knowledge sharing forums.",
      category: "Education",
      date: "28 Sep, 2024",
      readTime: "7 min read",
      image: blog2,
      icon: "📱",
      color: "bg-primary",
    },
    {
      id: 3,
      title: "'Smart Haat' for safe purchase and sale of sacrificial animals",
      excerpt:
        "Revolutionary digital platform transforming traditional livestock markets with technology-driven solutions for secure and transparent transactions.",
      category: "Innovation",
      date: "15 Jul, 2024",
      readTime: "6 min read",
      image: blog3,
      icon: "🚀",
      color: "bg-accent",
    },
    {
      id: 4,
      title: "Why Every Embassy Needs an ICT Officer (Technical and Economical point of view)",
      excerpt: "Diplomacy has moved into the network layer. Trade, services, labour, crime and influence now travel over fibre and satellite, and every Bangladeshi mission abroad now needs a dedicated ICT officer.",
      category: "GovTech",
      date: "9 Sep, 2026",
      readTime: "5 min read",
      image: embassyIct,
      icon: "🏛️",
      color: "bg-primary",
      url: "https://medium.com/@m.a.kowsar/why-every-embassy-needs-an-ict-officer-technical-and-economical-point-of-view-5f3ff337b7a8",
    },
    {
      id: 5,
      title: "Expanding STEM and AI education in Bangladesh: New hope for solving unemployment",
      excerpt: "Expanding science, technology, engineering, mathematics and AI education is being seen as a potential answer to Bangladesh's rising unemployment, especially among educated youth.",
      category: "Education",
      date: "4 Feb, 2025",
      readTime: "6 min read",
      image: stemAi,
      icon: "🎓",
      color: "bg-accent",
      url: "https://medium.com/@m.a.kowsar/expanding-stem-and-ai-education-in-bangladesh-new-hope-for-solving-unemployment-d995cc5a3de5",
    },
    {
      id: 6,
      title: "Digital Transformation in Government Services",
      excerpt: "How governments can move public services online, putting citizens first with simpler processes, shared digital infrastructure and secure, data-driven delivery.",
      category: "GovTech",
      date: "4 Dec, 2026",
      readTime: "5 min read",
      image: digitalTransformation,
      icon: "🏢",
      color: "bg-accent",
      url: "https://medium.com/@m.a.kowsar/digital-transformation-in-government-services-fefd2f0edb7d",
    },
  ];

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

  return (
    <>
      <section
        id="blog"
        className="py-24 px-4 bg-background transition-colors duration-300 relative overflow-hidden"
      >
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="eyebrow inline-block mb-5">06 — Writing</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-4">
              Notes &amp; <em className="text-accent">news</em>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Updates and perspectives on GovTech, AI, cyber safety and project delivery.
            </p>
          </div>

          {/* Blog Grid */}
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="group relative bg-card border border-border/50 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10"
              >
                {/* Image Container */}
                <div
                  className="relative overflow-hidden h-56 bg-gradient-to-br from-secondary to-muted cursor-pointer"
                  onClick={() => handleImageClick(post.image.src, post.title)}
                >
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    width={600}
                    height={448}
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                    onClick={() => handleImageClick(post.image.src, post.title)}
                  />

                  {/* Icon Badge */}
                  <div
                    className={`absolute -bottom-6 -right-6 w-20 h-20 ${post.color} rounded-2xl flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-transform duration-300`}
                  >
                    <span className="text-3xl transform -rotate-12 group-hover:rotate-0 transition-transform duration-300">
                      {post.icon}
                    </span>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 bg-background/90 backdrop-blur-sm text-foreground rounded-lg text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Title */}
                  <h3 className="font-display text-2xl leading-tight text-foreground mb-3 line-clamp-2 group-hover:text-accent transition-colors duration-300">
                    {post.url ? (
                      <a href={post.url} target="_blank" rel="noopener noreferrer" className="hover:underline decoration-accent underline-offset-4">
                        {post.title}
                      </a>
                    ) : (
                      post.title
                    )}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <div className="flex items-center gap-2">
                      <svg
                        className="w-4 h-4 text-muted-foreground"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <time className="text-xs text-muted-foreground">
                        {post.date}
                      </time>
                    </div>

                    <div className="flex items-center gap-2">
                      <svg
                        className="w-4 h-4 text-muted-foreground"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-xs text-muted-foreground">
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                  {post.url && (
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground border-b-2 border-accent pb-0.5 hover:text-accent transition-colors"
                    >
                      Read on Medium
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M9 7h8v8" />
                      </svg>
                    </a>
                  )}
                </div>

                {/* Hover Overlay Effect */}
                <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/20 rounded-2xl transition-all duration-300 pointer-events-none" />
              </article>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <a 
              href="/news"
              className="inline-flex items-center gap-2 h-12 px-7 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors"
            >
              View All Articles
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <ImageLightbox
        isOpen={lightboxState.isOpen}
        imageSrc={lightboxState.imageSrc}
        imageAlt={lightboxState.imageAlt}
        onClose={handleCloseLightbox}
      />
    </>
  );
}
