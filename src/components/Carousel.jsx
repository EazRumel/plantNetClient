
import { ArrowDown, ArrowRight, Leaf, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import heroPlant from "../assets/img/slide1.jpg";

const Carousel = () => (
  <section className="relative overflow-hidden bg-[#fafaf7]">
    <div className="pointer-events-none absolute right-0 top-0 h-[450px] w-[450px] rounded-full bg-[#e9eee3]/50 blur-3xl" />

    <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-8 px-6 pb-16 pt-32 sm:px-10 lg:min-h-[720px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-4 lg:px-14 lg:pb-20 lg:pt-28">

      <div className="relative z-10 max-w-xl py-8 lg:py-0">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#e1e6dc] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#57714d]">
          <Sparkles size={14} /> A little more green, every day
        </div>

     <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-[#263D2D] sm:text-6xl lg:text-[5rem]">
  Bring nature
  <br />
  into your <span className="text-[#527A50]">home.</span>
</h1>

        <p className="mt-7 max-w-md text-base leading-7 text-[#667264] sm:text-lg sm:leading-8">
          Good things take time. Find your next leafy friend and bring a calmer, greener feeling home.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link
            to="/plants"
            className="group inline-flex items-center gap-3 rounded-full bg-[#294434] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#294434]/15 transition hover:-translate-y-0.5 hover:bg-[#3e5d48]"
          >
            Shop the collection
            <ArrowRight size={17} className="transition group-hover:translate-x-1" />
          </Link>

          <a
            href="#featured-plants"
            className="inline-flex items-center gap-2 px-3 py-3 text-sm font-semibold text-[#52644e] hover:text-[#243b2d]"
          >
            Discover more <ArrowDown size={15} />
          </a>
        </div>

        <div className="mt-12 flex items-center gap-3 text-sm text-[#65735f]">
          <span className="flex -space-x-2 text-[#51714c]">
            <Leaf size={30} fill="currentColor" />
            <Leaf className="-ml-2 mt-2" size={22} fill="currentColor" />
          </span>
          <span>
            <strong className="font-semibold text-[#344b38]">A happier home</strong>
            <br />starts with something living.
          </span>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[620px] lg:ml-auto">
        <div className="absolute -right-3 top-6 h-[92%] w-[88%] rounded-[48%_48%_20px_20px] border border-[#e1e5dc] sm:-right-6 sm:top-8" />

        <div className="relative h-[390px] overflow-hidden rounded-[48%_48%_18px_18px] bg-[#e9ede5] shadow-[0_30px_70px_rgba(42,59,41,0.12)] sm:h-[510px] lg:h-[570px]">
          <img
            src={heroPlant}
            alt="Sunlit greenery, ready to brighten your home"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17271d]/35 via-transparent to-white/10" />

          <div className="absolute bottom-6 left-6 rounded-2xl border border-white/50 bg-white/90 px-5 py-4 shadow-lg backdrop-blur-md sm:bottom-9 sm:left-9">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#74816b]">
              Your next favorite
            </p>
            <p className="mt-1 font-serif text-xl text-[#293d2d]">
              Plant a little joy
            </p>
          </div>
        </div>

        <div className="absolute -left-5 top-1/3 hidden rounded-full border border-[#e9e9df] bg-white px-5 py-3 text-sm font-medium text-[#51624d] shadow-lg sm:block lg:-left-12">
          Grown with care <span className="ml-1 text-[#a5a66b]">✳</span>
        </div>
      </div>
    </div>
  </section>
);

export default Carousel;
