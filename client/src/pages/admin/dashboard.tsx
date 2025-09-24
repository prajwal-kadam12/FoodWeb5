import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import AdminHeader from "@/components/admin/admin-header";
import AdminNavigation from "@/components/admin/admin-navigation";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingBag, DollarSign, Utensils, Clock } from "lucide-react";

export default function AdminDashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || user?.role !== 'admin')) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, user, toast]);

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/admin/stats"],
    enabled: isAuthenticated && user?.role === 'admin',
  });

  const { data: recentOrders, isLoading: ordersLoading } = useQuery({
    queryKey: ["/api/orders"],
    enabled: isAuthenticated && user?.role === 'admin',
  });

  if (isLoading || !isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />
      <AdminNavigation activeTab="dashboard" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Today's Orders</p>
                  <p className="text-2xl font-bold" data-testid="text-today-orders">
                    {statsLoading ? "..." : stats?.todayOrders || 0}
                  </p>
                </div>
                <div className="bg-primary/10 p-3 rounded-lg">
                  <ShoppingBag className="text-primary w-6 h-6" />
                </div>
              </div>
              <p className="text-sm text-accent mt-2">+12% from yesterday</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Revenue</p>
                  <p className="text-2xl font-bold" data-testid="text-revenue">
                    ${statsLoading ? "..." : stats?.revenue || "0"}
                  </p>
                </div>
                <div className="bg-accent/10 p-3 rounded-lg">
                  <DollarSign className="text-accent w-6 h-6" />
                </div>
              </div>
              <p className="text-sm text-accent mt-2">+8% from yesterday</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Active Products</p>
                  <p className="text-2xl font-bold" data-testid="text-active-products">
                    {statsLoading ? "..." : stats?.activeProducts || 0}
                  </p>
                </div>
                <div className="bg-blue-500/10 p-3 rounded-lg">
                  <Utensils className="text-blue-500 w-6 h-6" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-2">3 new this week</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Pending Orders</p>
                  <p className="text-2xl font-bold" data-testid="text-pending-orders">
                    {statsLoading ? "..." : stats?.pendingOrders || 0}
                  </p>
                </div>
                <div className="bg-yellow-500/10 p-3 rounded-lg">
                  <Clock className="text-yellow-500 w-6 h-6" />
                </div>
              </div>
              <p className="text-sm text-destructive mt-2">Needs attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Orders */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">Recent Orders</h3>
            {ordersLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin w-6 h-6 border-4 border-primary border-t-transparent rounded-full" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-medium">Order ID</th>
                      <th className="text-left py-3 px-4 font-medium">Customer</th>
                      <th className="text-left py-3 px-4 font-medium">Total</th>
                      <th className="text-left py-3 px-4 font-medium">Status</th>
                      <th className="text-left py-3 px-4 font-medium">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders?.slice(0, 10).map((order: any) => (
                      <tr key={order.id} className="border-b border-border hover:bg-muted/50" data-testid={`row-order-${order.id}`}>
                        <td className="py-3 px-4 font-mono text-sm">#{order.id.slice(-8)}</td>
                        <td className="py-3 px-4">{order.customerName}</td>
                        <td className="py-3 px-4 font-semibold">${order.total}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            order.status === 'preparing' ? 'bg-blue-100 text-blue-800' :
                            order.status === 'out_for_delivery' ? 'bg-purple-100 text-purple-800' :
                            order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {order.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
