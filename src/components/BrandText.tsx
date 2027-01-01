import { Fragment } from 'react';

interface AmpTextProps {
  text: string;
}

/**
 * Renders any '&' character with the crisp upright sans-serif `.amp` class
 * so Playfair Display headings and wordmarks never show the curly italic glyph.
 */
export function AmpText({ text }: AmpTextProps) {
  if (!text.includes('&')) return <>{text}</>;
  const parts = text.split('&');
  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {part}
          {index < parts.length - 1 && <span className="amp">&amp;</span>}
        </Fragment>
      ))}
    </>
  );
}
