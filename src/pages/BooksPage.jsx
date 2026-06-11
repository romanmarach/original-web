import { useState } from "react";
import {
  books,
  currentlyReading,
  finishedReading,
  wantToRead,
} from "../data/content";
import Reveal from "../components/Reveal";

function FeaturedBook({ book, index }) {
  return (
    <Reveal>
      <article className="grid grid-cols-1 gap-8 border-b border-line py-14 first:pt-4 md:grid-cols-[200px_1fr] md:gap-14 md:py-16">
        <div className="mx-auto w-44 md:mx-0 md:w-full">
          <div className="cover-shadow aspect-[3/4] overflow-hidden bg-raised">
            <img
              src={book.image}
              alt={`${book.title} cover`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-center gap-4">
            <span className="font-mono text-[10px] tracking-[0.25em] text-gold-dim">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="h-px w-10 bg-line" />
            <span className="font-display text-[13px] italic text-gold">
              {book.author}
            </span>
          </div>

          <h2 className="m-0 mb-6 font-display text-[clamp(26px,3.5vw,38px)] font-medium leading-tight text-ivory">
            {book.title}
          </h2>

          {book.note && (
            <p className="m-0 mb-7 max-w-[600px] text-[14px] leading-8 text-stone">
              {book.note}
            </p>
          )}

          <blockquote className="relative m-0 max-w-[640px] border-l border-line-strong py-1 pl-7">
            <p className="m-0 font-display text-[16px] italic leading-[1.9] text-ivory/80">
              &ldquo;{book.quote}&rdquo;
            </p>
          </blockquote>
        </div>
      </article>
    </Reveal>
  );
}

function ReadingList({ label, status, items, collapsedCount = 10 }) {
  const clean = items.filter(Boolean);
  const collapsible = clean.length > collapsedCount;
  const [open, setOpen] = useState(!collapsible);
  const shown = open ? clean : clean.slice(0, collapsedCount);

  return (
    <div className="panel flex flex-col p-7 md:p-8">
      <div className="mb-6 flex items-baseline justify-between border-b border-line pb-5">
        <div>
          <span className="mb-2 block font-mono text-[9px] uppercase tracking-[0.25em] text-gold">
            {status}
          </span>
          <h2 className="m-0 font-display text-[22px] font-medium text-ivory">
            {label}
          </h2>
        </div>
        <span className="font-mono text-[11px] tracking-[0.1em] text-gold-dim">
          {clean.length}
        </span>
      </div>

      <ol className="m-0 flex-1 list-none space-y-2.5 p-0">
        {shown.map((book, i) => (
          <li key={book} className="flex gap-3 text-[13px] leading-6">
            <span className="w-6 shrink-0 pt-px font-mono text-[10px] tracking-wide text-gold-dim">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-ivory/65">{book}</span>
          </li>
        ))}
      </ol>

      {collapsible && (
        <button
          onClick={() => setOpen((v) => !v)}
          className="mt-7 cursor-pointer self-start border border-line bg-transparent px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-gold transition-colors hover:border-line-strong hover:text-gold-bright"
        >
          {open ? "Show Less" : `Show All ${clean.length}`}
        </button>
      )}
    </div>
  );
}

function BooksPage() {
  const totalRead = finishedReading.filter(Boolean).length;

  return (
    <section className="section-shell pb-24 pt-16 md:pb-32 md:pt-20">
      <Reveal>
        <div className="mb-6 border-b border-line pb-10">
          <span className="eyebrow mb-5">The Library</span>
          <h1 className="display-em m-0 mb-6 max-w-[720px] font-display text-[clamp(38px,5.5vw,62px)] font-medium leading-[1.05] text-ivory">
            Books that <em>shaped</em> the way I think.
          </h1>
          <div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
            <span>
              <span className="text-gold">{totalRead}</span> finished
            </span>
            <span>
              <span className="text-gold">{currentlyReading.length}</span> in
              progress
            </span>
            <span>
              <span className="text-gold">{wantToRead.length}</span> in the
              queue
            </span>
          </div>
        </div>
      </Reveal>

      {/* featured books */}
      <div className="mb-20 md:mb-24">
        {books.map((book, i) => (
          <FeaturedBook key={book.title} book={book} index={i} />
        ))}
      </div>

      {/* reading lists */}
      <Reveal>
        <div className="mb-10">
          <span className="eyebrow mb-4">The Shelves</span>
          <h2 className="display-em m-0 font-display text-[clamp(28px,4vw,40px)] font-medium text-ivory">
            Reading <em>Lists</em>
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 md:gap-8">
        <Reveal>
          <ReadingList
            label="Currently Reading"
            status="Now"
            items={currentlyReading}
          />
        </Reveal>
        <Reveal delay={0.08}>
          <ReadingList label="Finished" status="Done" items={finishedReading} />
        </Reveal>
        <Reveal delay={0.16}>
          <ReadingList label="Want to Read" status="Queue" items={wantToRead} />
        </Reveal>
      </div>
    </section>
  );
}

export default BooksPage;
