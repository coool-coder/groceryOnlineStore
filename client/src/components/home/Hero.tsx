import { heroSectionData } from "../../assets/assets";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative overflow-hidden min-h-[540px] mb-10 rounded-3xl flex items-center">
      <picture>
        <source media="(max-width: 639px)" srcSet={heroSectionData.mobileImage} />
        <img
          src={heroSectionData.hero_image}
          alt={heroSectionData.alt}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <div className="absolute inset-0 bg-linear-to-r from-app-green via-app-green/65 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-xl xl:pl-10">
          <h1 className="font-serif text-4xl sm:text-5xl text-white">
            {heroSectionData.title}
          </h1>
          <p className="text-base text-white/70 leading-relaxed mb-8 max-w-md">
            {heroSectionData.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/products"
              className="px-7 py-3 bg-orange-400 text-white font-semibold rounded-full hover:bg-orange-500 transition-all flex-center gap-2 active:scale-[0.98]">
              Shop Now
            </Link>

            <a
              href="#categories"
              className="px-7 py-3 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-all border-white/20">
              Browse Categories
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
