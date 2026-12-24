/*
 * A label that takes the pointer's pill as it lands on it: the word squashes,
 * overshoots and settles, as each letter in turn flashes in a colour and
 * cools back. The colour runs across the word from the thing's own (its
 * --accent or --ink) to the far side of the wheel. The motion is in
 * globals.css (.squash); this only splits the words into letters, each
 * knowing its place and how many there are.
 *
 * Read out as the plain words: the letters are hidden from screen readers.
 */
export const Squash = ({ children }: { children: string }) => {
  let n = 0;
  const count = children.replace(/\s/g, "").length;
  return (
    <>
      <span className="sr-only">{children}</span>
      <span
        aria-hidden
        className="squash"
        style={{ "--n": count } as React.CSSProperties}
      >
        {children.split(/(\s+)/).map((word, w) =>
          word.trim() ? (
            // a word doesn't break across lines just because it's in pieces
            <span key={w} className="whitespace-nowrap">
              {[...word].map((c, i) => (
                <span key={i} style={{ "--r": n++ } as React.CSSProperties}>
                  {c}
                </span>
              ))}
            </span>
          ) : (
            word
          ),
        )}
      </span>
    </>
  );
};
