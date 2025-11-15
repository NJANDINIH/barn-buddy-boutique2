import { Navigation } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import FlipCard from "@/components/FlipCard";
import FounderImage from "@/assets/SIYA.jpeg";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-green-50">
      <Navigation />

      {/* HEADER SECTION */}
      <section className="py-16 px-4 bg-gradient-to-r from-green-400 to-green-600 text-white text-center shadow-md">
        <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg">
          About FarmStock
        </h1>
        <p className="mt-3 text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
          Quality livestock. Ethical farming. Trusted service for over a decade.
        </p>
      </section>

      {/* FOUNDER SECTION */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center">
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden shadow-2xl border-4 border-green-500">
              <img
                src={FounderImage}
                alt="Founder"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <h2 className="text-3xl font-extrabold text-green-800 mt-6">
            Meet the Founder
          </h2>

          <p className="max-w-2xl mx-auto mt-4 text-green-700 leading-relaxed">
            Hi, I'm Siya — the founder of FarmStock. My passion for agriculture
            and livestock inspired me to build a reliable platform where farmers
            can find ethical, healthy, and certified animals with full
            transparency. FarmStock was created to connect communities, support
            ethical farming, and bring trust back into livestock trading.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="container mx-auto px-4 py-12 max-w-5xl space-y-10">

        {/* OUR STORY */}
        <FlipCard
          height="h-64"
          front={
            <div>
              <h2 className="text-3xl font-bold text-green-800 mb-2">
                Our Story
              </h2>
              <p className="text-green-700 opacity-80">
                Tap to learn more about how we started...
              </p>
            </div>
          }
          back={
            <div>
              <p className="text-white mb-4">
                Founded with a passion for sustainable agriculture, FarmStock
                connects farmers with premium livestock. We believe in ethical
                care, responsible breeding, and the importance of healthy animals.
              </p>
              <p className="text-white opacity-90">
                Over the years, we’ve grown into a trusted livestock provider
                serving farmers across the region.
              </p>
            </div>
          }
        />

        {/* OUR MISSION */}
        <FlipCard
          height="h-60"
          front={
            <div>
              <h2 className="text-3xl font-bold text-green-800 mb-2">
                Our Mission
              </h2>
              <p className="text-green-700 opacity-80">
                Tap to see our goals and purpose...
              </p>
            </div>
          }
          back={
            <div>
              <p className="text-white">
                Our mission is to provide farmers with access to top-quality
                livestock raised with integrity. We support sustainable farming
                practices while ensuring the highest animal welfare standards.
              </p>
            </div>
          }
        />

        {/* WHAT SETS US APART */}
        <Card
          className="
            border border-green-300 
            bg-gradient-to-br from-green-50 to-green-100/70
            shadow-md 
            hover:shadow-xl hover:shadow-green-300/40
            hover:-translate-y-1 
            transition-all duration-300 ease-out
            rounded-xl
          "
        >
          <CardContent className="pt-6 transition-all duration-300 hover:scale-[1.01]">
            <h2 className="text-3xl font-bold mb-6 text-green-800">
              What Sets Us Apart
            </h2>

            <div className="space-y-4">
              {[
                "Health-certified livestock with complete veterinary records",
                "Sustainable and ethical farming practices",
                "Expert guidance and ongoing support",
                "Fair pricing with transparent transactions",
                "Delivery and transport assistance available",
                "Breeding consultation services",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-green-700">{item}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* OUR VALUES */}
        <Card
          className="
            border border-green-300 
            bg-gradient-to-br from-green-50 to-green-100/70
            shadow-md 
            hover:shadow-xl hover:shadow-green-300/40
            hover:-translate-y-1 
            transition-all duration-300 ease-out
            rounded-xl
          "
        >
          <CardContent className="pt-6 transition-all duration-300 hover:scale-[1.01]">
            <h2 className="text-3xl font-bold mb-4 text-green-800">Our Values</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-green-800 mb-1">
                  Animal Welfare
                </h3>
                <p className="text-green-700 text-sm">
                  Animals are raised with proper nutrition, care, and veterinary
                  oversight.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-green-800 mb-1">
                  Sustainability
                </h3>
                <p className="text-green-700 text-sm">
                  We practice environmentally responsible and efficient farming.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-green-800 mb-1">Integrity</h3>
                <p className="text-green-700 text-sm">
                  We value honesty and transparency in every transaction.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-green-800 mb-1">Quality</h3>
                <p className="text-green-700 text-sm">
                  Only the finest, health-certified breeds meet our standards.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* FOOTER */}
      <footer className="mt-auto border-t py-8 px-4 bg-green-100">
        <div className="container mx-auto text-center text-green-700">
          <p>&copy; 2025 FarmStock. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default About;
