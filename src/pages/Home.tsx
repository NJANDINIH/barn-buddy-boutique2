// src/pages/Home.tsx
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { ArrowRight, Leaf, Shield, Heart } from "lucide-react";

// video imports
import heroVid from "../assets/hero.mp4";
import cowsVid from "../assets/cows.mp4";
import pigsVid from "../assets/pigs.mp4";
import goatsVid from "../assets/Goats .mp4"; // watch out for space in filename

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* HERO */}
      <section className="relative w-full h-screen overflow-hidden">
        <video
          src={heroVid}
          className="absolute inset-0 w-full h-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 flex items-center justify-center h-full px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
              Premium Quality Livestock
            </h1>
            <p className="mt-4 text-base sm:text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
              Your trusted source for healthy pigs, goats, and cows. Raised with care, delivered with pride.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/livestock" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto gap-2 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/30"
                >
                  Browse Livestock <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>

              <Link to="/about" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-green-600 text-white border border-green-500 hover:bg-green-700 hover:border-green-600 hover:shadow-lg hover:shadow-green-400/30 transition-all duration-300 hover:scale-105"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-12 md:py-16 px-4 bg-green-100">
        <div className="container mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 md:mb-12 text-green-900">
            Why Choose Us
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-2 hover:border-green-600 transition-colors bg-white">
              <CardContent className="pt-6 text-center">
                <div className="mb-4 flex justify-center">
                  <Shield className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-2 text-green-800">Certified Quality</h3>
                <p className="text-green-700">
                  All our livestock are health-certified and meet the highest quality standards.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-green-600 transition-colors bg-white">
              <CardContent className="pt-6 text-center">
                <div className="mb-4 flex justify-center">
                  <Leaf className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-2 text-green-800">Sustainable Farming</h3>
                <p className="text-green-700">
                  Raised using sustainable and ethical farming practices for healthy animals.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-green-600 transition-colors bg-white">
              <CardContent className="pt-6 text-center">
                <div className="mb-4 flex justify-center">
                  <Heart className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-2 text-green-800">Expert Care</h3>
                <p className="text-green-700">
                  Our experienced team ensures every animal receives proper nutrition and care.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-12 md:py-16 px-4 bg-gradient-to-br from-green-100 to-yellow-100">
        <div className="container mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 md:mb-12 text-green-900">Browse by Category</h2>
          <div className="grid gap-6 md:grid-cols-3">

            {/* Pigs */}
            <Link to="/pigs" className="group">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 relative">
                  <video
                    src={pigsVid}
                    className="absolute inset-0 w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                </div>
                <CardContent className="pt-6">
                  <h3 className="text-2xl font-semibold mb-2 group-hover:text-green-700 transition-colors">Pigs</h3>
                  <p className="text-green-800">Premium pig breeds for breeding and farming</p>
                </CardContent>
              </Card>
            </Link>

            {/* Goats */}
            <Link to="/goats" className="group">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 relative">
                  <video
                    src={goatsVid}
                    className="absolute inset-0 w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                </div>
                <CardContent className="pt-6">
                  <h3 className="text-2xl font-semibold mb-2 group-hover:text-green-700 transition-colors">Goats</h3>
                  <p className="text-green-800">Dairy and meat goats from quality stock</p>
                </CardContent>
              </Card>
            </Link>

            {/* Cows */}
            <Link to="/cows" className="group">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 relative">
                  <video
                    src={cowsVid}
                    className="absolute inset-0 w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                </div>
                <CardContent className="pt-6">
                  <h3 className="text-2xl font-semibold mb-2 group-hover:text-green-700 transition-colors">Cows</h3>
                  <p className="text-green-800">Certified beef and dairy cattle</p>
                </CardContent>
              </Card>
            </Link>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 px-4 bg-gradient-to-r from-green-400 to-green-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Start Your Farm?</h2>
          <p className="text-base sm:text-lg mb-6 max-w-2xl mx-auto">
            Browse our complete livestock selection and find the perfect animals for your farming needs.
          </p>

          <Link to="/livestock">
            <Button
              size="lg"
              className="gap-2 bg-yellow-400 text-green-900 hover:bg-yellow-500 hover:text-green-950 transition-all"
            >
              View All Livestock <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto border-t py-8 px-4 bg-green-100">
        <div className="container mx-auto text-center text-green-800">
          <p>&copy; 2025 FarmStock. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
