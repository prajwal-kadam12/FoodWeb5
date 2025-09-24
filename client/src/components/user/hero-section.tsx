import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";

export default function HeroSection() {
  return (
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
                className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
                data-testid="button-order-now-hero"
              >
                Order Now
              </Button>
              <Button 
                variant="outline"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary"
                data-testid="button-view-menu-hero"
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
  );
}
