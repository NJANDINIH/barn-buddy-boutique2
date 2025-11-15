import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { ShoppingCart, ChevronDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Import cow images
import MilkCow from "@/assets/thomas-m-evans-mg2ACzid4fY-unsplash.jpg"; // Milk breed
import Cow2 from "@/assets/monika-kubala-OpMfiq8nPI0-unsplash.jpg";
import Cow3 from "@/assets/kelly-sikkema-duLT3Qmu6Xw-unsplash.jpg";
import Cow4 from "@/assets/clement-mabula-UYZdcNH7OKg-unsplash.jpg";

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
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-blue-600 animate-bounce">
            <ChevronDown className="w-7 h-7" />
          </div>
        </div>
        {/* Back */}
        <div className="absolute inset-0 bg-blue-600 text-white rounded-xl shadow-lg p-6 rotate-y-180 backface-hidden flex flex-col justify-center items-center text-center">
          {back}
        </div>
      </div>
    </div>
  );
};

const Cows = () => {
  const { toast } = useToast();

  // 4 cows only
  const cows = [
    {
      id: "1",
      name: "Milk Cow",
      breed: "Holstein",
      age_months: 24,
      weight_kg: 500,
      price: 1500,
      description: "High-yield milk breed, excellent for dairy farming.",
      image: MilkCow,
    },
    {
      id: "2",
      name: "Beef Cow 1",
      breed: "Angus",
      age_months: 18,
      weight_kg: 400,
      price: 1200,
      description: "Premium beef cattle with certified genetics.",
      image: Cow2,
    },
    {
      id: "3",
      name: "Beef Cow 2",
      breed: "Hereford",
      age_months: 20,
      weight_kg: 450,
      price: 1300,
      description: "Excellent meat production, calm temperament.",
      image: Cow3,
    },
    {
      id: "4",
      name: "Beef Cow 3",
      breed: "Simmental",
      age_months: 22,
      weight_kg: 470,
      price: 1400,
      description: "Dual-purpose breed for milk and meat.",
      image: Cow4,
    },
  ];

  const addToCart = (productId: string, name: string) => {
    toast({
      title: "Added to cart",
      description: `${name} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen bg-blue-50">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <span className="text-6xl mb-4 inline-block">🐄</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Certified Cattle</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Premium beef and dairy cattle with certified genetics. Excellent for meat production and dairy farming.
          </p>
        </div>

        {/* Single row for all cards */}
        <div className="flex gap-6 overflow-x-auto pb-4">
          {cows.map((cow) => (
            <div key={cow.id} className="flex-shrink-0 w-80">
              <FlipCard
                height="h-80"
                front={
                  <div className="h-full flex flex-col">
                    <img
                      src={cow.image}
                      alt={cow.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <h3 className="text-xl font-semibold mb-2">{cow.name}</h3>
                      <div className="space-y-1 text-sm text-muted-foreground mb-2">
                        <p>Breed: {cow.breed}</p>
                        <p>Age: {cow.age_months} months</p>
                        <p>Weight: {cow.weight_kg} kg</p>
                      </div>
                      <span className="text-2xl font-bold text-primary">${cow.price}</span>
                    </div>
                  </div>
                }
                back={
                  <div className="px-4">
                    <p className="mb-4">{cow.description}</p>
                    <Button
                      onClick={() => addToCart(cow.id, cow.name)}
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

export default Cows;
