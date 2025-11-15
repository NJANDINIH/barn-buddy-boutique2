import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, ChevronDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Import your pig images
import Amber from "@/assets/amber-kipp-EwJMBIshgXU-unsplash.jpg";
import Diego from "@/assets/diego-san-tlJ_5jVHMF4-unsplash.jpg";
import Kenneth from "@/assets/kenneth-schipper-6y7jACxmhP8-unsplash.jpg";
import Laura from "@/assets/laura-anderson-CP9GGy_LkIY-unsplash.jpg";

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

const Pigs = () => {
  const { toast } = useToast();

  const pigs = [
    {
      id: "1",
      name: "Amber Pig",
      breed: "Large White",
      age_months: 8,
      weight_kg: 120,
      price: 350,
      description: "Friendly and hardy, perfect for breeding.",
      image: Amber,
    },
    {
      id: "2",
      name: "Diego Pig",
      breed: "Berkshire",
      age_months: 6,
      weight_kg: 90,
      price: 300,
      description: "Known for quality meat and calm temperament.",
      image: Diego,
    },
    {
      id: "3",
      name: "Kenneth Pig",
      breed: "Hampshire",
      age_months: 7,
      weight_kg: 110,
      price: 320,
      description: "Excellent growth rate and lean meat production.",
      image: Kenneth,
    },
    {
      id: "4",
      name: "Laura Pig",
      breed: "Duroc",
      age_months: 5,
      weight_kg: 80,
      price: 280,
      description: "Friendly, fast-growing, and very hardy breed.",
      image: Laura,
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
          <span className="text-6xl mb-4 inline-block">🐷</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Premium Pigs</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Quality pig breeds for breeding, farming, and meat production. All
            animals are health-certified and well-cared for.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pigs.map((pig) => (
            <FlipCard
              key={pig.id}
              height="h-80"
              front={
                <div className="h-full flex flex-col">
                  <img
                    src={pig.image}
                    alt={pig.name}
                    className="w-full h-48 object-cover"
                  />
                  <CardContent className="flex-1 flex flex-col justify-between pt-4">
                    <h3 className="text-xl font-semibold mb-2">{pig.name}</h3>
                    <div className="space-y-1 text-sm text-muted-foreground mb-2">
                      <p>Breed: {pig.breed}</p>
                      <p>Age: {pig.age_months} months</p>
                      <p>Weight: {pig.weight_kg} kg</p>
                    </div>
                    <span className="text-2xl font-bold text-primary">
                      R{pig.price}
                    </span>
                  </CardContent>
                </div>
              }
              back={
                <div className="px-4">
                  <p className="mb-4">{pig.description}</p>
                  <Button
                    onClick={() => addToCart(pig.id, pig.name)}
                    className="gap-2"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </Button>
                </div>
              }
            />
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

export default Pigs;
