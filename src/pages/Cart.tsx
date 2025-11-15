import { Navigation } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Trash2 } from "lucide-react";

const Cart = () => {
  // Placeholder cart - in a real app, this would use React Context or state management
  const cartItems: any[] = [];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <Card className="max-w-2xl mx-auto">
            <CardContent className="pt-12 pb-12 text-center">
              <ShoppingCart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-6">
                Start browsing our livestock to add items to your cart.
              </p>
              <Button asChild>
                <a href="/livestock">Browse Livestock</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4 mb-8">
              {/* Cart items would be mapped here */}
            </div>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xl font-semibold">Total</span>
                  <span className="text-2xl font-bold text-primary">$0.00</span>
                </div>
                <Button className="w-full" size="lg">
                  Proceed to Checkout
                </Button>
                <p className="text-sm text-muted-foreground text-center mt-4">
                  We'll contact you after checkout to arrange delivery and finalize the transaction.
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <footer className="border-t py-8 px-4 bg-muted/30 mt-12">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 FarmStock. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Cart;
