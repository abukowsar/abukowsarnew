"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Briefcase, Download, Users, Workflow, X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import Header from "@/components/header";
import ImageLightbox from "@/components/image-lightbox";
import Footer from "@/components/footer";

import { projects, projectCategories } from "@/data/projects";

export default function Portfolio() {
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    imageSrc: string;
    imageAlt: string;
  }>({
    isOpen: false,
    imageSrc: "",
    imageAlt: "",
  });

  const [fullscreenImage, setFullscreenImage] = useState<{
    isOpen: boolean;
    imageSrc: string;
    imageAlt: string;
  }>({
    isOpen: false,
    imageSrc: "",
    imageAlt: "",
  });

  const [zoomLevel, setZoomLevel] = useState(1);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const allProjects = projects;

  const categories = projectCategories;
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProjects = selectedCategory === "All"
    ? allProjects
    : allProjects.filter(project => project.category === selectedCategory);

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

  const handleFullscreenImage = (imageSrc: string, imageAlt: string) => {
    setFullscreenImage({
      isOpen: true,
      imageSrc,
      imageAlt,
    });
  };

  const handleCloseFullscreen = () => {
    setFullscreenImage({
      ...fullscreenImage,
      isOpen: false,
    });
    // Reset zoom and position
    setZoomLevel(1);
    setImagePosition({ x: 0, y: 0 });
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.5, 5));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.5, 0.5));
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
    setImagePosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoomLevel > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - imagePosition.x,
        y: e.clientY - imagePosition.y,
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoomLevel > 1) {
      setImagePosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background">
        {/* Header - Hero Style */}
        <div className="relative py-20 grid-paper">
          <div className="max-w-6xl mx-auto px-4">

            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Side - Content */}
              <div className="space-y-8">
                {/* Header Section */}
                <div className="text-center md:text-left space-y-4">
                  <div className="flex items-center justify-center md:justify-start gap-3 flex-wrap">
                    <div>
                      <p className="eyebrow mb-3">Project portfolio</p>
                      <h1 className="text-5xl md:text-6xl text-foreground leading-none">
                        Work I&apos;ve <em className="text-accent">led</em>
                      </h1>
                    </div>
                    <span className="px-3 py-1 border border-border rounded-full font-mono text-xs uppercase tracking-wider text-muted-foreground">PMP</span>
                    <span className="px-3 py-1 border border-border rounded-full font-mono text-xs uppercase tracking-wider text-muted-foreground">PMI-ACP</span>
                  </div>
                </div>



                {/* Download Resume Button */}
                <div className="w-full">
                  <button
                    onClick={() => {
                      const link = document.createElement("a");
                      link.href = "/resume.pdf";
                      link.download = "resume.pdf";
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }}
                    className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors text-lg"
                  >
                    <Download size={20} />
                    Download Resume (PDF)
                  </button>
                </div>

                {/* Social Links */}
                <div className="flex justify-center md:justify-start gap-8 pt-4">
                  <a
                    href="https://www.linkedin.com/in/abukowsar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-accent font-medium text-lg transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>

                {/* Description */}
                <div className="pt-4">
                  <p className="text-lg text-muted-foreground text-center md:text-left">
                    A portfolio of national-scale GovTech, cyber-safety, AI, EdTech and event platforms I have led, with my role, delivery approach and key deliverables for each.
                  </p>
                </div>
              </div>

              {/* Right Side - Stats & Info */}
              <div className="space-y-8">
                {/* Project Stats */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-6 bg-card/50 backdrop-blur-sm border border-border rounded-xl">
                    <p className="text-3xl font-bold text-accent mb-2">{allProjects.length}+</p>
                    <p className="text-muted-foreground">Total Projects</p>
                  </div>
                  <div className="text-center p-6 bg-card/50 backdrop-blur-sm border border-border rounded-xl">
                    <p className="text-3xl font-bold text-accent mb-2">{categories.length - 1}</p>
                    <p className="text-muted-foreground">Categories</p>
                  </div>
                  <div className="text-center p-6 bg-card/50 backdrop-blur-sm border border-border rounded-xl">
                    <p className="text-3xl font-bold text-accent mb-2">PMP</p>
                    <p className="text-muted-foreground">& PMI-ACP Certified</p>
                  </div>
                  <div className="text-center p-6 bg-card/50 backdrop-blur-sm border border-border rounded-xl">
                    <p className="text-3xl font-bold text-accent mb-2">12+</p>
                    <p className="text-muted-foreground">Years Experience</p>
                  </div>
                </div>

                {/* Quick Navigation */}
                <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Quick Navigation</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {categories.slice(1, 5).map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedCategory === category
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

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

        {/* Projects Grid */}
        <div className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <article
                  key={project.title}
                  className="group bg-card border border-border rounded-xl overflow-hidden hover:border-accent transition-all hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-1 flex flex-col"
                >
                  <div className="relative h-48 bg-gradient-to-br from-accent/10 to-accent/5 overflow-hidden group/image">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Fullscreen Button */}
                    <button
                      onClick={() => handleFullscreenImage(project.image.src, project.title)}
                      aria-label={`View ${project.title} full screen`}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center opacity-0 group-hover/image:opacity-100 transition-all duration-300 hover:scale-110"
                    >
                      <ZoomIn className="w-5 h-5" />
                    </button>

                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-background/90 text-foreground rounded-full text-xs font-medium">
                        {project.category}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${
                        project.status === "In Progress" ? "bg-yellow-500/90" : project.status === "Completed" ? "bg-blue-600/90" : "bg-green-600/90"
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <span className="text-sm text-muted-foreground shrink-0">
                        {project.year}
                      </span>
                    </div>

                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      {project.summary}
                    </p>

                    <dl className="space-y-2 text-sm mb-4">
                      <div className="flex gap-2">
                        <Briefcase className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <dt className="sr-only">Role</dt>
                        <dd className="text-muted-foreground"><span className="font-medium text-foreground">Role:</span> {project.role}</dd>
                      </div>
                      <div className="flex gap-2">
                        <Workflow className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <dt className="sr-only">Approach</dt>
                        <dd className="text-muted-foreground"><span className="font-medium text-foreground">Approach:</span> {project.methodology}</dd>
                      </div>
                      <div className="flex gap-2">
                        <Users className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <dt className="sr-only">Stakeholders</dt>
                        <dd className="text-muted-foreground"><span className="font-medium text-foreground">Stakeholders:</span> {project.stakeholders}</dd>
                      </div>
                    </dl>

                    <div className="mb-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Key deliverables</p>
                      <ul className="space-y-1">
                        {project.deliverables.map((d) => (
                          <li key={d} className="text-sm text-foreground/80 flex gap-2">
                            <span className="text-accent">▸</span>{d}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-auto pt-2">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-accent/10 text-accent rounded text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="py-20 bg-muted/30">
          <div className="max-w-4xl mx-auto text-center px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Interested in Working Together?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              I'm always open to discussing new opportunities and exciting projects.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all duration-300 hover:shadow-xl hover:shadow-primary/25 hover:scale-105"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>

      <ImageLightbox
        isOpen={lightboxState.isOpen}
        imageSrc={lightboxState.imageSrc}
        imageAlt={lightboxState.imageAlt}
        onClose={handleCloseLightbox}
      />

      {/* Enhanced Fullscreen Image Modal with Zoom */}
      {fullscreenImage.isOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          {/* Close Button */}
          <button
            onClick={handleCloseFullscreen}
            className="absolute top-4 right-4 z-60 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
          >
            <X className="w-6 h-6" />
          </button>
          
          {/* Navigation Bar */}
          <div className="absolute top-4 left-4 z-60 flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Home</span>
            </Link>
            <div className="px-4 py-2 bg-white/10 text-white rounded-lg">
              <span className="text-sm font-medium">{fullscreenImage.imageAlt}</span>
            </div>
          </div>

          {/* Zoom Controls */}
          <div className="absolute top-4 right-20 z-60 flex items-center gap-2">
            <button
              onClick={handleZoomOut}
              className="w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              title="Zoom Out"
            >
              <ZoomOut className="w-5 h-5" />
            </button>
            <div className="px-3 py-2 bg-white/10 text-white rounded-lg text-sm font-medium min-w-[60px] text-center">
              {Math.round(zoomLevel * 100)}%
            </div>
            <button
              onClick={handleZoomIn}
              className="w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              title="Zoom In"
            >
              <ZoomIn className="w-5 h-5" />
            </button>
            <button
              onClick={handleResetZoom}
              className="w-10 h-10 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              title="Reset Zoom"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
          
          {/* Image Container with Zoom and Pan */}
          <div 
            className="relative max-w-full max-h-full overflow-hidden cursor-move"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <Image
              src={fullscreenImage.imageSrc}
              alt={fullscreenImage.imageAlt}
              width={1200}
              height={800}
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl transition-transform duration-200 select-none"
              style={{
                transform: `scale(${zoomLevel}) translate(${imagePosition.x / zoomLevel}px, ${imagePosition.y / zoomLevel}px)`,
                cursor: zoomLevel > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default'
              }}
              draggable={false}
            />
          </div>
          
          {/* Enhanced Image Info */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-lg">
            <p className="text-sm font-medium text-center">{fullscreenImage.imageAlt}</p>
            <p className="text-xs text-white/70 text-center mt-1">
              Use zoom controls • Drag to pan when zoomed • Click outside or press X to close
            </p>
          </div>
          
          {/* Click outside to close */}
          <div 
            className="absolute inset-0 -z-10" 
            onClick={handleCloseFullscreen}
          ></div>
        </div>
      )}
      
      <Footer />
    </>
  );
}