import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BookCover from "./book-cover";
import { books } from "@/data/books";

export default function Books() {
  const shelf = books.slice(0, 5);

  return (
    <section id="books" className="py-28 px-4 sm:px-6 bg-muted/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-12 gap-10 mb-16 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5">07 — Books</p>
            <h2 className="text-5xl md:text-6xl text-foreground leading-[1.02]">
              Guides from <em className="text-accent">the delivery floor</em>
            </h2>
          </div>
          <p className="lg:col-span-5 text-lg text-muted-foreground leading-relaxed">
            Handbooks and training modules on project management, cyber safety, AI and
            leadership, written from hands-on programme experience.
          </p>
        </div>

        {/* Shelf */}
        <div className="relative">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8 items-end">
            {shelf.map((book, i) => (
              <Link
                key={book.slug}
                href={book.reader ? `/books/${book.slug}` : `/books#${book.slug}`}
                className="group block"
                style={{ transform: `translateY(${i % 2 ? 0 : -8}px)` }}
              >
                <BookCover
                  book={book}
                  sizes="(min-width: 1024px) 220px, 45vw"
                  className="transition-transform duration-500 group-hover:-translate-y-3 group-hover:-rotate-1"
                />
                <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-accent">
                  {book.category}
                </p>
                <p className="mt-1 font-display text-xl leading-tight text-foreground group-hover:text-accent transition-colors">
                  {book.title}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/books"
            className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
          >
            Browse all {books.length} books <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
