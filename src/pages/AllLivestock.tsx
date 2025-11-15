import { Navigation } from "@/components/Navigation";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// ----------------------------
// IMPORT IMAGES
// ----------------------------

// Cows (YOUR EXACT FILES)
import cowLimousin from "@/assets/clement-mabula-UYZdcNH7OKg-unsplash.jpg";
import cowBeefmaster from "@/assets/kelly-sikkema-duLT3Qmu6Xw-unsplash.jpg";
import cowJersey from "@/assets/monika-kubala-OpMfiq8nPI0-unsplash.jpg";
import cowNguni from "@/assets/thomas-m-evans-mg2ACzid4fY-unsplash.jpg";

// Pigs
import pig1 from "@/assets/amber-kipp-EwJMBIshgXU-unsplash.jpg";
import pig2 from "@/assets/diego-san-tlJ_5jVHMF4-unsplash.jpg";
import pig3 from "@/assets/laura-anderson-CP9GGy_LkIY-unsplash.jpg";

// Goats
import goat1 from "@/assets/florian-van-duyn-J9wZ6D2kYPw-unsplash.jpg";
import goat2 from "@/assets/maxime-agnelli-bhD6TGRjnWc-unsplash.jpg";
import goat3 from "@/assets/nandhu-kumar-jAMcUbsTvWE-unsplash.jpg";
import goat4 from "@/assets/nataliya-melnychuk-BjGj8x5cdSk-unsplash.jpg";
import goat5 from "@/assets/sergiu-valena-so8R5rTDTXM-unsplash.jpg";

// Assign images (NO RANDOM)
const cowImages = [cowLimousin, cowBeefmaster, cowJersey, cowNguni];
const pigImages = [pig1, pig2, pig3];
const goatImages = [goat1, goat2, goat3, goat4, goat5];

// Price ranges
const getRandomPrice = (category: string) => {
  switch (category) {
    case "cow":
      return Math.floor(Math.random() * (14000 - 10000 + 1)) + 10000;
    case "pig":
      return Math.floor(Math.random() * (3000 - 1500 + 1)) + 1500;
    case "goat":
      return Math.floor(Math.random() * (4500 - 2000 + 1)) + 2000;
    default:
      return 0;
  }
};

const AllLivestock = () => {
  const { toast } = useToast();

  const { data: livestock, isLoading } = useQuery({
    queryKey: ["all-livestock"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("livestock_products")
        .select("*")
        .eq("is_available", true)
        .order("category");

      if (error) throw error;

      return data.map((item, index) => {
        item.price = getRandomPrice(item.category);

        if (item.category === "cow") item.image = cowImages[index % cowImages.length];
        if (item.category === "pig") item.image = pigImages[index % pigImages.length];
        if (item.category === "goat") item.image = goatImages[index % goatImages.length];

        return item;
      });
    },
  });

  const addToCart = (productId: string, name: string) => {
    toast({
      title: "Added to cart",
      description: `${name} has been added to your cart.`,
    });
  };

  const pigs = livestock?.filter(item => item.category === "pig") || [];
  const goats = livestock?.filter(item => item.category === "goat") || [];
  const cows = livestock?.filter(item => item.category === "cow") || [];

  const LivestockGrid = ({ items }: { items: any[] }) => (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => (
        <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
          <div className="h-48">
            <img src={item.image} className="h-full w-full object-cover" />
          </div>
          <CardContent className="pt-6">
            <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{item.breed}</p>

            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-primary">R{item.price}</span>
              <Button onClick={() => addToCart(item.id, item.name)} className="gap-2">
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">All Livestock</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse our complete selection of premium livestock.
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">Loading livestock...</div>
        ) : (
          <Tabs defaultValue="all">
            <TabsList className="grid grid-cols-4 max-w-md mx-auto mb-8">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pigs">Pigs</TabsTrigger>
              <TabsTrigger value="goats">Goats</TabsTrigger>
              <TabsTrigger value="cows">Cows</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <LivestockGrid items={livestock || []} />
            </TabsContent>
            <TabsContent value="pigs">
              <LivestockGrid items={pigs} />
            </TabsContent>
            <TabsContent value="goats">
              <LivestockGrid items={goats} />
            </TabsContent>
            <TabsContent value="cows">
              <LivestockGrid items={cows} />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
};

export default AllLivestock;
