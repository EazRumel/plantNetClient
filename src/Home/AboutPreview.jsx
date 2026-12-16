
import { Leaf, Sprout, Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const AboutPreview = () => {
  return (
    <section className="py-16 md:py-24 px-5">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* Image */}
        <div className="relative">
          <div className="rounded-[30px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b"
              alt="Beautiful green plants"
              className="w-full h-[320px] md:h-[430px] object-cover"
            />
          </div>

          <div className="absolute -bottom-5 -right-3 md:-right-5 bg-green-700 text-white p-5 rounded-2xl shadow-xl">
            <Leaf size={30} />
            <p className="font-semibold mt-2">Grow With Nature</p>
          </div>
        </div>

        {/* Content */}
        <div className="pt-6 md:pt-0">

          <p className="text-green-700 font-semibold tracking-widest uppercase text-sm mb-4">
            About Tree Planet
          </p>

          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
            Bringing Nature
            <span className="text-green-700"> Closer to You.</span>
          </h2>

          <p className="text-gray-600 leading-relaxed text-base md:text-lg mb-7">
            We believe plants make everyday spaces more beautiful,
            refreshing, and connected to nature. Tree Planet makes
            discovering and shopping for plants simple and convenient.
          </p>

          {/* Features */}
          <div className="space-y-4 mb-8">

            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-full">
                <Sprout className="text-green-700" size={20} />
              </div>
              <p className="font-medium">
                Explore different plant varieties
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-full">
                <Leaf className="text-green-700" size={20} />
              </div>
              <p className="font-medium">
                Find plants for every space
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-full">
                <Heart className="text-green-700" size={20} />
              </div>
              <p className="font-medium">
                Make greenery part of everyday life
              </p>
            </div>

          </div>

          {/* Learn More */}
          <Link
            to="/about"
            className="inline-flex items-center gap-2 bg-green-700 text-white px-7 py-3 rounded-full font-semibold hover:bg-green-800 transition duration-300"
          >
            Learn More About Us
            <ArrowRight size={18} />
          </Link>

        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
