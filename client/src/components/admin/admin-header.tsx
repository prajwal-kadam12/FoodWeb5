import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Bell, User } from "lucide-react";

export default function AdminHeader() {
  const { user } = useAuth();

  return (
    <header className="bg-card shadow-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-primary">Admin Dashboard</h1>
            <span className="px-3 py-1 bg-accent text-accent-foreground text-sm font-medium rounded-full">
              Online
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm"
              className="relative"
              data-testid="button-notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                5
              </span>
            </Button>
            
            <div className="flex items-center space-x-2">
              {user?.profileImageUrl ? (
                <img 
                  src={user.profileImageUrl} 
                  alt="Admin Avatar" 
                  className="w-8 h-8 rounded-full object-cover" 
                />
              ) : (
                <User className="w-5 h-5" />
              )}
              <span className="font-medium" data-testid="text-admin-name">
                {user?.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : "Admin"}
              </span>
            </div>
            
            <Button 
              variant="destructive"
              size="sm"
              onClick={() => window.location.href = '/api/logout'}
              data-testid="button-logout"
            >
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
