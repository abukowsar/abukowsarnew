"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import BookCover from "@/components/book-cover";
import { books, bookCategories } from "@/data/books";

export default function BooksPage() {
  const [category, setCategory] = useState("All");
  const filtered = category === "All" ? books : books.filter((b) => b.category === category);
  const [featured, ...rest] = books;

  return (
    <>
      <Header />
      <main className="bg-background">
        {/* Hero with featured book */}
        <section className="relative overflow-hidden border-b border-border">
          <div aria-hidden className="absolute inset-0 grid-paper [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
          <div aria-hidden className="absolute -top-32 right-0 w-[520px] h-[520px] pointer-events-none" style={{ background: "radial-gradient(closest-side, color-mix(in oklch, var(--accent) 22%, transparent), transparent)" }} />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28 grid lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-5">Books &amp; training modules</p>
              <h1 className="text-5xl md:text-7xl leading-[0.98] text-foreground">
                Practical guides for people who <em className="text-accent">deliver</em>.
              </h1>
              <p className="mt-8 text-lg text-muted-foreground max-w-xl leading-relaxed">
                {books.length} titles by Engr Abu Kowsar on project management, cyber safety, AI,
                leadership and digital transformation. Each one is also available as a workshop
                or training session.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href={featured.reader ? `/books/${featured.slug}` : `#${featured.slug}`}
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
                >
                  <BookOpen className="w-4 h-4" /> {featured.reader ? `Read “${featured.title}”` : "Start with the latest"}
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-border bg-card font-semibold hover:border-accent hover:text-accent transition-colors"
                >
                  Book a training session <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 relative h-[420px] hidden sm:block">
              {rest.slice(0, 2).map((b, i) => (
                <div
                  key={b.slug}
                  className="absolute top-8 w-48"
                  style={{ left: i ? "58%" : "4%", transform: `rotate(${i ? 7 : -7}deg)` }}
                >
                  <BookCover book={b} sizes="192px" />
                </div>
              ))}
              <div className="absolute left-1/2 -translate-x-1/2 top-0 w-60 z-10">
                <BookCover book={featured} sizes="240px" />
              </div>
            </div>
          </div>
        </section>

        {/* Filters */}
        <div className="sticky top-[72px] z-30 bg-background/85 backdrop-blur-xl border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex gap-2 overflow-x-auto scrollbar-hide">
            {bookCategories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`shrink-0 px-4 h-9 rounded-full text-sm font-medium border transition-colors ${
                  category === c
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Catalogue */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
            {filtered.map((book) => (
              <article id={book.slug} key={book.slug} className="scroll-mt-40 grid grid-cols-[140px_1fr] sm:grid-cols-[180px_1fr] gap-6 sm:gap-8 items-start">
                {book.reader ? (
                  <Link href={`/books/${book.slug}`} className="group block" aria-label={`Read ${book.title} online`}>
                    <BookCover book={book} sizes="180px" className="transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-1" />
                  </Link>
                ) : (
                  <BookCover book={book} sizes="180px" />
                )}
                <div>
                  <p className="eyebrow">{book.category} · {book.format}</p>
                  <h2 className="mt-3 text-3xl md:text-4xl leading-tight text-foreground">{book.title}</h2>
                  <p className="mt-2 text-accent font-medium">{book.subtitle}</p>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{book.description}</p>
                  {book.reader && (
                    <Link
                      href={`/books/${book.slug}`}
                      className="mt-6 mr-6 inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                    >
                      <BookOpen className="w-4 h-4" /> Read online · {book.reader.pages} pages
                    </Link>
                  )}
                  <Link
                    href="/#contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground border-b-2 border-accent pb-0.5 hover:text-accent transition-colors"
                  >
                    {book.reader ? "Request a workshop" : "Request a copy or workshop"} <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
