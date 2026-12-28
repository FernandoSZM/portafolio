import { useEffect, useState } from 'react';

const phrases = {
  es: ['Desarrollo de software', 'Ingeniería de datos', 'Análisis de datos'],
  en: ['Software Development', 'Data Engineering', 'Data Analysis'],
};

export default function TypingLine({ es, paused, reduce }) {
  const words = es ? phrases.es : phrases.en;
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const phrase = words[index];

  useEffect(() => {
    if (paused || reduce) return;
    const complete = length === phrase.length;
    const delay = complete ? 2200 : length === 0 ? 320 : deleting ? 35 : 68;
    const timer = window.setTimeout(() => {
      if (deleting && length === 1) {
        setIndex((index + 1) % words.length);
        setDeleting(false);
        setLength(0);
      } else {
        const erase = complete || deleting;
        setDeleting(erase);
        setLength(length + (erase ? -1 : 1));
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [index, length, deleting, phrase, words, paused, reduce]);

  const shown = paused || reduce ? phrase.length : length;
  return (
    <p className="typing">
      <span className="sr-only">{words.join(', ')}</span>
      <span className="typed" aria-hidden="true">
        {phrase.slice(0, shown)}
        {!paused && !reduce && <span className="caret" />}
        <span className="remaining">{phrase.slice(shown)}</span>
      </span>
    </p>
  );
}
