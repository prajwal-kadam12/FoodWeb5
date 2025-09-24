import { useQuery } from "@tanstack/react-query";

const defaultCategories = [
  { 
    id: "pizza", 
    name: "Pizza", 
    imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" 
  },
  { 
    id: "burgers", 
    name: "Burgers", 
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" 
  },
  { 
    id: "asian", 
    name: "Asian", 
    imageUrl: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" 
  },
  { 
    id: "drinks", 
    name: "Drinks", 
    imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" 
  },
  { 
    id: "desserts", 
    name: "Desserts", 
    imageUrl: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" 
  },
  { 
    id: "healthy", 
    name: "Healthy", 
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" 
  },
];

export default function CategorySection() {
  const { data: categories = defaultCategories, isLoading } = useQuery({
    queryKey: ["/api/categories"],
  });

  return (
    <section className="py-12 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl font-bold text-center mb-8">Browse by Category</h3>
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin w-6 h-6 border-4 border-primary border-t-transparent rounded-full" />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {categories.map((category: any) => (
              <div 
                key={category.id} 
                className="bg-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer text-center"
                data-testid={`category-${category.id}`}
              >
                <img 
                  src={category.imageUrl} 
                  alt={category.name} 
                  className="w-16 h-16 mx-auto rounded-full object-cover mb-3" 
                />
                <h4 className="font-semibold">{category.name}</h4>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
