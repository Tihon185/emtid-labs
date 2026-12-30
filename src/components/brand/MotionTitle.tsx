import React from 'react';

export interface MotionTitleLine {
  text: string;
  className?: string;
}

interface MotionTitleProps {
  lines: MotionTitleLine[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  id?: string;
  suffix?: React.ReactNode;
  suffixText?: string;
}

const charDelay = (line: number, word: number, character: number) =>
  55 + ((line * 7 + word * 5 + character * 3) % 17) * 24;

export const MotionTitle: React.FC<MotionTitleProps> = ({
  lines,
  as = 'h2',
  className = '',
  id,
  suffix,
  suffixText = '',
}) => {
  const Tag = as;
  const accessibleText = lines.map((line) => line.text).join(' ') + suffixText;

  return (
    <Tag id={id} className={`motion-title ${className}`.trim()} aria-label={accessibleText}>
      <span className="motion-title__visual" aria-hidden="true">
        {lines.map((line, lineIndex) => (
          <span
            key={`${lineIndex}-${line.text}`}
            className={`motion-title__line ${line.className || ''}`.trim()}
          >
            {line.text.split(/(\s+)/).map((token, tokenIndex) => {
              if (/^\s+$/.test(token)) {
                return <span key={`space-${tokenIndex}`}> </span>;
              }
              return (
                <span className="motion-title__word" key={`word-${tokenIndex}`}>
                  {Array.from(token).map((character, characterIndex) => (
                    <span
                      className="motion-title__mask"
                      key={`char-${characterIndex}`}
                    >
                      <span
                        className="motion-title__char"
                        style={{
                          '--char-delay': `${charDelay(lineIndex, tokenIndex, characterIndex)}ms`,
                        } as React.CSSProperties}
                      >
                        {character}
                      </span>
                    </span>
                  ))}
                </span>
              );
            })}
            {lineIndex === lines.length - 1 ? suffix : null}
          </span>
        ))}
      </span>
    </Tag>
  );
};
