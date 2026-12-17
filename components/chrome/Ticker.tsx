import { tickerItems } from "@/lib/site";

/**
 * The thin running strip above the header. The track holds two copies of the
 * list and travels exactly half its width, so the loop is seamless.
 */
export default function Ticker() {
  const items = [...tickerItems];
  if (!items.length) return null;
  const row = items.length < 4 ? [...items, ...items, ...items] : items;
  const speed = `${Math.max(28, 0.22 * row.join("").length)}s`;

  return (
    <div
      className="ticker relative flex h-full items-center overflow-hidden bg-moss text-linen"
      role="marquee"
      aria-label={items.join(". ")}
    >
      <span
        className="relative z-10 flex h-full shrink-0 items-center gap-2 bg-moss pl-4 pr-3 md:pl-8"
        aria-hidden
      >
        <span className="relative flex h-2 w-2">
          <span className="live-ring absolute inset-0 rounded-full bg-sage" />
          <span className="relative h-2 w-2 rounded-full bg-[#a9b27a]" />
        </span>
      </span>
      <span
        className="pointer-events-none absolute inset-y-0 left-9 z-10 w-10 bg-gradient-to-r from-moss to-transparent md:left-14"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-moss to-transparent"
        aria-hidden
      />
      <div
        className="marquee-track flex w-max shrink-0"
        style={{ ["--marquee-speed" as string]: speed }}
        aria-hidden
      >
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <li
                key={i}
                className="flex items-center whitespace-nowrap text-[0.66rem] font-semibold uppercase tracking-[0.16em] md:text-[0.7rem]"
              >
                <span className="px-6 md:px-8">{t}</span>
                <svg viewBox="0 0 10 10" className="h-2 w-2 text-[#a9b27a]" aria-hidden>
                  <path d="M5 0 6.2 3.8 10 5 6.2 6.2 5 10 3.8 6.2 0 5 3.8 3.8z" fill="currentColor" />
                </svg>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
