import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  books,
  currentlyReading,
  finishedReading,
  wantToRead,
} from "../data/content";
import { spine, splitEntry } from "../lib/spine";
import Shelf from "../components/Shelf";

const fade = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -8% 0px" },
  transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] },
};

const stats = [
  ["Featured notes", books.length],
  ["Currently reading", currentlyReading.length],
  ["Finished", finishedReading.length],
  ["Want to read", wantToRead.length],
];

/* two dense columns side by side - the sheer length of the lists is the
   point, so rows stay tight and every title reads on one line */
const ledger = [
  ["Read", finishedReading],
  ["Want to read", wantToRead],
];

function BooksPage() {
  const [shelf, setShelf] = useState("finished");
  const shelfBooks = shelf === "finished" ? finishedReading : wantToRead;
  const spines = useMemo(() => shelfBooks.map(spine), [shelfBooks]);

  return (
    <>
      <section className="phead wrap">
        <motion.div {...fade}>
          <p className="eyebrow">The library</p>
          <h1>Books that shaped the shelf</h1>
          <p className="lede">
            Books that had a profound impact on either my worldview, my
            understanding of the human condition, or simply left a lasting
            impression on me.
          </p>
        </motion.div>
      </section>

      <section className="wrap" style={{ paddingBottom: "6rem" }}>
        <div className="bstrip">
          {stats.map(([label, value]) => (
            <div className="bstat" key={label}>
              <b>{value}</b>
              <em>{label}</em>
            </div>
          ))}
        </div>

        <div className="now">
          <p className="now__label">
            <i aria-hidden="true" />
            Currently reading
          </p>
          <ul className="now__list">
            {currentlyReading.map((entry) => {
              const { title, author } = splitEntry(entry);
              return (
                <li key={entry}>
                  {title}
                  <small>{author}</small>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="work-head">
          <motion.div {...fade}>
            <p className="eyebrow">Notes</p>
            <h2>Books I keep returning to</h2>
          </motion.div>
        </div>

        <div className="book-feature-grid">
          {books.map((book, index) => (
            <motion.article
              key={book.title}
              {...fade}
              transition={{ ...fade.transition, delay: index * 0.08 }}
              className="card book-note"
            >
              <img
                className="book-note__img"
                src={book.image}
                alt={`${book.title} cover`}
                loading="lazy"
                decoding="async"
              />
              <div className="book-note__veil">
                <p className="meta">{book.author}</p>
                <h3>{book.title}</h3>
                <p className="book-note__text">{book.thoughts}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="ornament" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>

        <div className="views">
          <div>
            <p className="eyebrow">Shelf</p>
            <h2>
              {shelf === "finished" ? "Finished reading" : "Want to read"}
            </h2>
          </div>
          <div className="toggle" role="group" aria-label="Choose shelf list">
            <button
              type="button"
              aria-pressed={shelf === "finished"}
              onClick={() => setShelf("finished")}
            >
              Finished
            </button>
            <button
              type="button"
              aria-pressed={shelf === "want"}
              onClick={() => setShelf("want")}
            >
              Want to read
            </button>
          </div>
        </div>

        <Shelf
          spines={spines}
          label={`${shelfBooks.length} books`}
          hint={`${shelfBooks.length} books - hover a spine for its author - hover either edge to travel the shelf`}
        />

        <div className="ornament" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>

        <div className="work-head">
          <motion.div {...fade}>
            <p className="eyebrow">The record</p>
          </motion.div>
        </div>

        <div className="ledger">
          {ledger.map(([heading, list]) => (
            <motion.section className="ledger__block" key={heading} {...fade}>
              <div className="ledger__head">
                <h3>{heading}</h3>
                <span className="meta">{list.length}</span>
              </div>
              <ul className="ledger__list">
                {list.map((entry, index) => {
                  const { title, author } = splitEntry(entry);
                  return (
                    <li key={`${entry}-${index}`}>
                      <span className="ledger__title">{title}</span>
                      {author ? (
                        <span className="ledger__author">{author}</span>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </motion.section>
          ))}
        </div>
      </section>
    </>
  );
}

export default BooksPage;


