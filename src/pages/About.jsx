
import {
  Leaf,
  Sprout,
  Heart,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="bg-[#f8faf6] text-gray-800">

      {/* Hero Section */}
      <section className="px-6 py-20 md:py-28">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-green-700 font-semibold uppercase tracking-widest text-sm mb-4">
              About Tree Planet
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Bringing Nature
              <span className="text-green-700"> Closer to You.</span>
            </h1>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              We believe that plants make everyday spaces more beautiful,
              refreshing, and connected to nature. Tree Planet makes
              discovering and shopping for plants simple and convenient.
            </p>

            <Link
              to="/plants"
              className="inline-flex items-center gap-2 bg-green-700 text-white px-7 py-3 rounded-full hover:bg-green-800 transition"
            >
              Explore Plants <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative">
            <div className="bg-green-100 rounded-[40px] p-5 md:p-8">
              <img
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b"
                alt="Beautiful collection of green plants"
                className="w-full h-[350px] md:h-[450px] object-cover rounded-[30px]"
              />
            </div>
            <div className="absolute -bottom-5 -left-3 md:-left-8 bg-white shadow-xl rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-3 rounded-full">
                  <Leaf className="text-green-700" />
                </div>
                <div>
                  <p className="font-bold">Grow With Nature</p>
                  <p className="text-sm text-gray-500">
                    Make room for greenery
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-green-700 font-semibold uppercase tracking-widest text-sm mb-3">
            Our Story
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            A Little More Green in Everyday Life
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto">
            Tree Planet was created around a simple idea: bringing plants
            closer to people. Whether someone is decorating a home,
            creating a peaceful workspace, or starting their first
            gardening journey, we want to make finding the right plant
            easier.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-green-700 font-semibold uppercase tracking-widest text-sm mb-3">
              What Drives Us
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Our Mission & Vision
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-green-100">
              <div className="bg-green-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <Sprout className="text-green-700" size={28} />
              </div>

              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>

              <p className="text-gray-600 leading-relaxed">
                To make plant shopping accessible and convenient by
                offering a simple platform where customers can discover
                plants, explore their features, and find suitable options
                for their spaces.
              </p>
            </div>

            <div className="bg-green-800 text-white p-8 md:p-10 rounded-3xl">
              <div className="bg-white/15 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <Heart size={28} />
              </div>

              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>

              <p className="text-green-50 leading-relaxed">
                To build a welcoming online destination for plant lovers
                and encourage more people to make greenery a part of
                their everyday surroundings.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <p className="text-green-700 font-semibold uppercase tracking-widest text-sm mb-3">
              Why Tree Planet
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              What Makes Us Different?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {[
              {
                icon: ShoppingBag,
                title: "Easy Plant Shopping",
                description:
                  "Explore different plant categories and find options that match your needs."
              },
              {
                icon: Leaf,
                title: "Variety of Plants",
                description:
                  "Discover indoor, outdoor, succulent, and herb plants in one place."
              },
              {
                icon: CheckCircle2,
                title: "Simple Experience",
                description:
                  "Enjoy a straightforward shopping experience from browsing to checkout."
              }
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="p-8 rounded-3xl bg-[#f8faf6] border border-green-100 hover:shadow-lg transition"
                >
                  <div className="bg-green-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-5">
                    <Icon className="text-green-700" size={27} />
                  </div>

                  <h3 className="text-xl font-bold mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto bg-green-800 rounded-[35px] px-8 py-14 md:py-20 text-center text-white">

          <Leaf size={42} className="mx-auto mb-5 text-green-200" />

          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            Ready to Bring Nature Home?
          </h2>

          <p className="text-green-100 max-w-xl mx-auto mb-8">
            Discover plants that bring a little more life and greenery
            into your everyday spaces.
          </p>

          <Link
            to="/plants"
            className="inline-flex items-center gap-2 bg-white text-green-800 px-7 py-3 rounded-full font-semibold hover:bg-green-100 transition"
          >
            Shop Plants <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </div>
  );
};

export default About;
