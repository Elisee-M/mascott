export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">
            Clothing &amp; Thrift · Kigali
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
            Because you deserve to look <span className="italic text-gold">fabulous</span>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/60 sm:text-base">
            Handpicked jeans, tops, dresses and thrift treasures. New pieces land every week -
            come find your next favourite.
          </p>
          {/* hero:cta */}
        </div>
        {/* hero:image */}
      </div>
    </section>
  );
}
