import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

interface FeaturedProductsProps {
  onAddToCart: (product: any) => void;
}

export default function FeaturedProducts({ onAddToCart }: FeaturedProductsProps) {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["/api/products", selectedCategory],
  });

  const { data: categories = [] } = useQuery({
    queryKey: ["/api/categories"],
  });

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const filteredProducts = selectedCategory 
    ? products.filter((product: any) => product.categoryId === selectedCategory)
    : products;

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-3xl font-bold">Popular Right Now</h3>
          <div className="flex space-x-2">
            <Button 
              variant={!selectedCategory ? "default" : "secondary"}
              onClick={() => setSelectedCategory("")}
              data-testid="filter-all"
            >
              All
            </Button>
            {categories.slice(0, 4).map((category: any) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "secondary"}
                onClick={() => setSelectedCategory(category.id)}
                data-testid={`filter-${category.name.toLowerCase()}`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product: any) => (
              <div 
                key={product.id} 
                className="bg-card rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group"
                data-testid={`product-${product.id}`}
              >
                <div className="relative">
                  <img 
                    src={product.imageUrl || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"} 
                    alt={product.name} 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" 
                  />
                  {product.discount > 0 && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-accent text-accent-foreground px-2 py-1 text-xs font-semibold rounded-full">
                        {product.discount}% OFF
                      </span>
                    </div>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleFavorite(product.id)}
                    className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 rounded-full shadow-md"
                    data-testid={`button-favorite-${product.id}`}
                  >
                    <Heart 
                      className={`w-4 h-4 ${
                        favorites.includes(product.id) 
                          ? 'text-destructive fill-destructive' 
                          : 'text-muted-foreground'
                      }`} 
                    />
                  </Button>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-lg mb-2">{product.name}</h4>
                  <p className="text-muted-foreground text-sm mb-3">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-primary">
                        ${product.price}
                      </span>
                      {product.originalPrice && parseFloat(product.originalPrice) > parseFloat(product.price) && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                    <Button 
                      onClick={() => onAddToCart(product)}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium"
                      data-testid={`button-add-to-cart-${product.id}`}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
