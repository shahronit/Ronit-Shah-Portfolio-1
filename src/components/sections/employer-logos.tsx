import Image from "next/image";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

const logos = [
  { src: "/images/brands/astound.svg", alt: "Astound Digital" },
  { src: "/images/brands/tech-mahindra.svg", alt: "Tech Mahindra" },
  { src: "/images/brands/lodestone.svg", alt: "Lodestone Software Services" },
];

export function EmployerLogosSection() {
  return (
    <section className="border-y border-charcoal/10 bg-white/80 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Employers & experience
          </p>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {logos.map((logo) => (
              <li key={logo.alt} className="grayscale transition hover:grayscale-0">
                <Image src={logo.src} alt={logo.alt} width={180} height={48} className="h-10 w-auto" />
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}