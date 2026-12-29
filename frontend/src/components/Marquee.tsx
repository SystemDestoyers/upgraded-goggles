export default function Marquee({ items, big = false }: { items: string[]; big?: boolean }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line bg-marquee py-3 text-marqueetext" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-8 pe-8">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8">
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className={`flex items-center gap-8 whitespace-nowrap font-mono uppercase tracking-[0.25em] text-marqueetext/70 ${big ? "text-5xl font-extrabold sm:text-7xl" : "text-xs"}`}>
                {item}<span className="inline-block h-2 w-2 bg-marqueetext/50" />
              </span>))}
          </div>))}
      </div>
    </div>
  );
}
