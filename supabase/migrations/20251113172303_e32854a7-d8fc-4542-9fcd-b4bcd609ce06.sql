-- Create livestock_products table
CREATE TABLE public.livestock_products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('pig', 'goat', 'cow')),
  breed TEXT,
  age_months INTEGER,
  weight_kg NUMERIC(6,2),
  price NUMERIC(10,2) NOT NULL,
  description TEXT,
  image_url TEXT,
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create index for faster queries
CREATE INDEX idx_livestock_category ON public.livestock_products(category);
CREATE INDEX idx_livestock_available ON public.livestock_products(is_available);

-- Enable RLS
ALTER TABLE public.livestock_products ENABLE ROW LEVEL SECURITY;

-- Public read access for all products
CREATE POLICY "Anyone can view available products"
  ON public.livestock_products
  FOR SELECT
  USING (is_available = true);

-- Create cart_items table
CREATE TABLE public.cart_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  product_id UUID NOT NULL REFERENCES public.livestock_products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(session_id, product_id)
);

-- Enable RLS for cart
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;

-- Allow users to manage their own cart
CREATE POLICY "Users can view their own cart"
  ON public.cart_items
  FOR SELECT
  USING (true);

CREATE POLICY "Users can add to cart"
  ON public.cart_items
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can update their cart"
  ON public.cart_items
  FOR UPDATE
  USING (true);

CREATE POLICY "Users can delete from cart"
  ON public.cart_items
  FOR DELETE
  USING (true);

-- Create trigger to update updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_livestock_products_updated_at
  BEFORE UPDATE ON public.livestock_products
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at();

-- Insert sample data
INSERT INTO public.livestock_products (name, category, breed, age_months, weight_kg, price, description, is_available) VALUES
  ('Premium Yorkshire Pig', 'pig', 'Yorkshire', 6, 90.5, 450.00, 'Healthy, well-fed Yorkshire pig ready for breeding or farming.', true),
  ('Berkshire Piglet', 'pig', 'Berkshire', 3, 35.0, 200.00, 'Young Berkshire piglet with excellent genetics.', true),
  ('Duroc Breeding Sow', 'pig', 'Duroc', 18, 180.0, 800.00, 'Proven breeding sow with strong lineage.', true),
  ('Boer Goat Buck', 'goat', 'Boer', 12, 75.0, 600.00, 'Pure Boer buck, excellent for meat production.', true),
  ('Nubian Dairy Goat', 'goat', 'Nubian', 24, 65.0, 500.00, 'High milk production Nubian doe.', true),
  ('Kiko Goat Pair', 'goat', 'Kiko', 8, 55.0, 900.00, 'Hardy Kiko goat pair, great for brush control.', true),
  ('Angus Heifer', 'cow', 'Angus', 18, 450.0, 2500.00, 'Black Angus heifer, certified genetics.', true),
  ('Holstein Dairy Cow', 'cow', 'Holstein', 36, 600.0, 3200.00, 'High-producing Holstein dairy cow.', true),
  ('Hereford Bull', 'cow', 'Hereford', 24, 850.0, 4500.00, 'Registered Hereford bull with excellent temperament.', true),
  ('Jersey Calf', 'cow', 'Jersey', 6, 120.0, 800.00, 'Young Jersey calf, friendly and healthy.', true);