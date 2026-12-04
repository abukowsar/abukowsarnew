import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen, Languages, Layers } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import BookCover from "@/components/book-cover";
import FlipBook from "@/components/flip-book";
import { books } from "@/data/books";

const readable = books.filter((b) => b.reader);

export const dynamicParams = false;

export function generateStaticParams() {
  return readable.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const book = readable.find((b) => b.slug === slug);
  if (!book) return {};
  const title = `${book.title}: read online`;
  return {
    title,
    description: book.description,
    alternates: { canonical: `/books/${book.slug}` },
    openGraph: {
      title: `${title} — Engr Abu Kowsar`,
      description: book.description,
      images: book.coverImage ? [{ url: book.coverImage.src, width: book.coverImage.width, height: book.coverImage.height }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description: book.description },
  };
}

export default async function ReadBookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = readable.find((b) => b.slug === slug);
  if (!book?.reader) notFound();
  const { reader } = book;

  return (
    <>
      <Header />
      <main className="bg-background">
        <section className="relative overflow-hidden border-b border-border">
          <div aria-hidden className="absolute inset-0 grid-paper [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-12 grid md:grid-cols-[200px_1fr] gap-10 items-center">
            <BookCover book={book} sizes="200px" className="hidden md:block" />
            <div>
              <Link href="/books" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors">
                <ArrowLeft className="w-4 h-4" /> All books
              </Link>
              <p className="eyebrow mt-6">{book.category} · Read online</p>
              <h1 className="mt-3 text-4xl md:text-6xl leading-[1] text-foreground">{book.title}</h1>
              <p className="mt-3 text-accent font-medium">{book.subtitle}</p>
              <p className="mt-5 text-muted-foreground leading-relaxed max-w-2xl">{book.description}</p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <li className="inline-flex items-center gap-2"><Layers className="w-4 h-4 text-accent" /> {reader.pages} pages</li>
                <li className="inline-flex items-center gap-2"><Languages className="w-4 h-4 text-accent" /> {reader.language}</li>
                <li className="inline-flex items-center gap-2"><BookOpen className="w-4 h-4 text-accent" /> Click, swipe or use ← → to turn pages</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-2 sm:px-6 py-10">
          <FlipBook slug={book.slug} title={book.title} reader={reader} />
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>Available to read online only. Want it as a workshop or training session for your team?</p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              Book a training session <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
