import React from "react";

interface HeroSlideshowProps {
  title: string;
  tagline: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
}

export const HeroSlideshow: React.FC<HeroSlideshowProps> = ({
  title,
  subtitle,
  ctaText,
}) => {
  return (
    <section className="relative min-h-[60vh] sm:min-h-[70vh] md:min-h-[80vh] lg:min-h-[92vh] flex items-center overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 w-full z-10">
        <div className="space-y-4 sm:space-y-6 md:space-y-8 text-left">
          {/* Main Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-5xl font-montserrat font-black leading-tight animate-fade-in">
            <span className="text-white text-shadow-lg">{title}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-white text-base sm:text-lg md:text-xl lg:text-2xl font-montserrat font-medium max-w-4xl leading-relaxed text-shadow animate-slide-up">
            {subtitle}
          </p>

          {/* CTA Button */}
          <a
            href="mailto:nivedan@futureandai.com?cc=team@futureandai.com"
            className="bg-gradient-to-r from-accent-orange to-accent-pink hover:from-accent-pink hover:to-accent-orange text-white px-4 py-2 sm:px-5 sm:py-2 md:px-6 md:py-3 rounded-xl font-montserrat font-bold text-base sm:text-lg transition-all duration-300 transform hover:scale-110 shadow-2xl backdrop-blur-sm inline-block"
          >
            {ctaText}
          </a>
        </div>
      </div>

      {/* Image */}
      <div className="hidden md:block absolute top-0 right-0 w-1/2 lg:w-1/2 h-full translate-x-4">
        <img
          src="/hero-image.jpg"
          alt="Nivedan Rathi"
          className="w-full h-full object-cover brightness-110 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/10 to-transparent"></div>
      </div>

      {/* Mobile Background Image */}
      <div className="md:hidden absolute inset-0 opacity-30">
        <img
          src="/hero-image.jpg"
          alt="Nivedan Rathi"
          className="w-full h-full object-cover brightness-110 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
      </div>
    </section>
  );
};
