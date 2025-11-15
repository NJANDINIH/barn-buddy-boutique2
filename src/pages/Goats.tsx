import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { ShoppingCart, ChevronDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Import goat images
import Florian from "@/assets/florian-van-duyn-J9wZ6D2kYPw-unsplash.jpg";
import Maxime from "@/assets/maxime-agnelli-bhD6TGRjnWc-unsplash.jpg";
import Nandhu from "@/assets/nandhu-kumar-jAMcUbsTvWE-unsplash.jpg";
import Nataliya1 from "@/assets/nataliya-melnychuk-BjGj8x5cdSk-unsplash.jpg";

// FlipCard component
const FlipCard = ({ front, back, height = "h-64" }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`relative w-full ${height} perspective cursor-pointer`}
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className={`relative w-full h-full duration-700 transform-style-preserve-3d ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden bg-white rounded-xl shadow-lg overflow-hidden">
          {front}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-green-600 animate-bounce">
            <ChevronDown className="w-7 h-7" />
          </div>
        </div>
        {/* Back */}
        <div className="absolute inset-0 bg-green-600 text-white rounded-xl shadow-lg p-6 rotate-y-180 backface-hidden flex flex-col justify-center items-center text-center">
          {back}
        </div>
      </div>
    </div>
  );
};

const Goats = () => {
  const { toast } = useToast();

  // Only 4 goats
  const goats = [
    {
      id: "1",
      name: "Florian Goat",
      breed: "Boer",
      age_months: 12,
      weight_kg: 45,
      price: 250,
      description: "Excellent meat breed with calm temperament.",
      image: Florian,
    },
    {
      id: "2",
      name: "Maxime Goat",
      breed: "Saanen",
      age_months: 10,
      weight_kg: 35,
      price: 220,
      description: "High milk production dairy goat.",
      image: Maxime,
    },
    {
      id: "3",
      name: "Nandhu Goat",
      breed: "Alpine",
      age_months: 8,
      weight_kg: 30,
      price: 200,
      description: "Hardy dairy breed with excellent temperament.",
      image: Nandhu,
    },
    {
      id: "4",
      name: "Nataliya Goat",
      breed: "Nubian",
      age_months: 9,
      weight_kg: 32,
      price: 210,
      description: "Friendly, long-eared breed, great for milk.",
      image: Nataliya1,
    },
  ];

  const addToCart = (productId: string, name: string) => {
    toast({
      title: "Added to cart",
      description: `${name} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen bg-green-50">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <span className="text-6xl mb-4 inline-block">🐐</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Quality Goats</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Dairy and meat goats from quality stock. Perfect for milk production, meat, or brush control.
          </p>
        </div>

        {/* Single row for all cards */}
        <div className="flex gap-6 overflow-x-auto pb-4">
          {goats.map((goat) => (
            <div key={goat.id} className="flex-shrink-0 w-80">
              <FlipCard
                height="h-80"
                front={
                  <div className="h-full flex flex-col">
                    <img
                      src={goat.image}
                      alt={goat.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <h3 className="text-xl font-semibold mb-2">{goat.name}</h3>
                      <div className="space-y-1 text-sm text-muted-foreground mb-2">
                        <p>Breed: {goat.breed}</p>
                        <p>Age: {goat.age_months} months</p>
                        <p>Weight: {goat.weight_kg} kg</p>
                      </div>
                      <span className="text-2xl font-bold text-primary">${goat.price}</span>
                    </div>
                  </div>
                }
                back={
                  <div className="px-4">
                    <p className="mb-4">{goat.description}</p>
                    <Button
                      onClick={() => addToCart(goat.id, goat.name)}
                      className="gap-2"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Add to Cart
                    </Button>
                  </div>
                }
              />
            </div>
          ))}
        </div>
      </div>

      <footer className="border-t py-8 px-4 bg-muted/30 mt-12">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 FarmStock. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Goats;
