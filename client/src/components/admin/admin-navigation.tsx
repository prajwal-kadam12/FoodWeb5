import { Link, useLocation } from "wouter";
import { BarChart3, Utensils, ShoppingBag, Tags } from "lucide-react";

interface AdminNavigationProps {
  activeTab?: string;
}

export default function AdminNavigation({ activeTab }: AdminNavigationProps) {
  const [location] = useLocation();

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3, path: "/admin" },
    { id: "products", label: "Products", icon: Utensils, path: "/admin/products" },
    { id: "orders", label: "Orders", icon: ShoppingBag, path: "/admin/orders" },
    { id: "offers", label: "Offers", icon: Tags, path: "/admin/offers" },
  ];

  const getActiveTab = () => {
    if (activeTab) return activeTab;
    
    if (location === "/admin/products") return "products";
    if (location === "/admin/orders") return "orders";
    if (location === "/admin/offers") return "offers";
    return "dashboard";
  };

  const currentActiveTab = getActiveTab();

  return (
    <nav className="bg-card border-b border-border sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentActiveTab === tab.id;
            
            return (
              <Link
                key={tab.id}
                href={tab.path}
                className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center transition-colors ${
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground"
                }`}
                data-testid={`nav-${tab.id}`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
