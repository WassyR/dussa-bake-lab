import { useTheme } from '../context/ThemeContext'
import { classNames } from '../lib/format'

/**
 * Swaps the site between the bright look and the chocolate one.
 *
 * Drawn as two small square swatches — paper and chocolate — the way a
 * maison shows the colours of a box, rather than a sun and moon: this is not
 * a light/dark mode so much as two brand palettes. The active one carries an
 * outline. Still a single switch, for keyboards and screen readers.
 */
export default function ThemeToggle({ className = '', onDark = false }) {
  const { theme, toggle } = useTheme()
  const bright = theme === 'bright'
  const ring = onDark ? 'outline-white' : 'outline-espresso'

  return (
    <button
      type="button"
      onClick={toggle}
      role="switch"
      aria-checked={!bright}
      aria-label={bright ? 'Switch to the chocolate look' : 'Switch to the bright look'}
      title={bright ? 'Chocolate look' : 'Bright look'}
      className={classNames('flex h-11 shrink-0 items-center gap-2 px-1.5', className)}
    >
      <span
        aria-hidden="true"
        className={classNames(
          'h-4 w-4 border border-black/15 bg-[#f6efe5] outline-offset-[3px] transition-[outline-color] duration-300',
          bright ? `outline outline-1 ${ring}` : 'outline outline-1 outline-transparent',
        )}
      />
      <span
        aria-hidden="true"
        className={classNames(
          'h-4 w-4 border border-black/15 bg-[#3a2217] outline-offset-[3px] transition-[outline-color] duration-300',
          !bright ? `outline outline-1 ${ring}` : 'outline outline-1 outline-transparent',
        )}
      />
    </button>
  )
}
