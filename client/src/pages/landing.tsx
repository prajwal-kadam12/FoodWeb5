import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Utensils, Clock, MapPin, Star, Shield } from "lucide-react";
import { useLocation } from "wouter";

export default function Landing() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card shadow-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary">FoodDelivery</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline"
                onClick={() => setLocation('/admin/login')}
                className="border-primary text-primary hover:bg-primary/10"
                data-testid="button-admin-login"
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin Login
              </Button>
              <Button 
                onClick={() => window.location.href = '/api/login'}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="button-login"
              >
                Login
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl lg:text-6xl font-bold text-white mb-4">
                Delicious Food <br />Delivered Fast
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Order from your favorite restaurants and get fresh, hot meals delivered to your door in minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => window.location.href = '/api/login'}
                  className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
                  data-testid="button-order-now"
                >
                  Order Now
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => window.location.href = '/api/login'}
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary"
                  data-testid="button-view-menu"
                >
                  View Menu
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Delicious food collage" 
                className="rounded-xl shadow-2xl"
              />
              <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center space-x-2">
                  <Clock className="text-accent w-5 h-5" />
                  <span className="font-semibold">30 min delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12">Why Choose FoodDelivery?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Clock className="text-primary w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Fast Delivery</h4>
              <p className="text-muted-foreground">Get your food delivered in 30 minutes or less</p>
            </div>
            <div className="text-center">
              <div className="bg-accent/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Utensils className="text-accent w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Quality Food</h4>
              <p className="text-muted-foreground">Fresh ingredients and top-rated restaurants</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <MapPin className="text-primary w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Real-time Tracking</h4>
              <p className="text-muted-foreground">Track your order from kitchen to doorstep</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12">Popular Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { name: "Pizza", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" },
              { name: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" },
              { name: "Asian", image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" },
              { name: "Drinks", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" },
              { name: "Desserts", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" },
              { name: "Healthy", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" },
            ].map((category) => (
              <div key={category.name} className="bg-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer text-center">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-16 h-16 mx-auto rounded-full object-cover mb-3" 
                />
                <h4 className="font-semibold">{category.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Ready to Order?</h3>
          <p className="text-xl text-white/90 mb-8">Join thousands of satisfied customers</p>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
            data-testid="button-get-started"
          >
            Get Started
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted-foreground">&copy; 2024 FoodDelivery. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
