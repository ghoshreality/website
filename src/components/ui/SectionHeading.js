/* =========================================================
   COMPONENT: SectionHeading
   Purpose: Reusable section heading block used across all
            major sections. Renders eyebrow + heading + 
            optional body copy.
   Reference: T00 — global typography system
   Behaviour: Pure presentational, no state.
========================================================= */

/**
 * SectionHeading — shared section header block
 *
 * @param {string}  eyebrow   - Uppercase tracked label
 * @param {string}  heading   - Large serif heading (supports line breaks)
 * @param {string}  [body]    - Optional introductory paragraph
 * @param {'left'|'center'} [align] - Text alignment (default: 'left')
 * @param {'dark'|'light'}  [theme] - Colour scheme (default: 'dark')
 * @param {string}  [className] - Additional wrapper classes
 */
export default function SectionHeading({
  eyebrow,
  heading,
  body,
  align = 'left',
  theme = 'dark',
  className = '',
}) {
  const isLight = theme === 'light';
  const isCentered = align === 'center';

  return (
    <div
      className={[
        'section-heading',
        isCentered ? 'text-center' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {eyebrow && (
        <span
          className={[
            'eyebrow',
            isCentered ? 'justify-center' : '',
            isLight ? 'eyebrow--light' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {eyebrow}
        </span>
      )}

      {heading && (
        <h2
          className={[
            'section-heading__title',
            isLight ? 'section-heading__title--light' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          dangerouslySetInnerHTML={{ __html: heading }}
        />
      )}

      {body && (
        <p
          className={[
            'section-heading__body',
            isLight ? 'section-heading__body--light' : '',
            isCentered ? 'mx-auto' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {body}
        </p>
      )}
    </div>
  );
}
