import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MapPin, CheckCircle, Clock, Truck, Package } from "lucide-react";

interface OrderTrackingModalProps {
  open: boolean;
  onClose: () => void;
  order?: any;
}

export default function OrderTrackingModal({ 
  open, 
  onClose, 
  order 
}: OrderTrackingModalProps) {
  // Mock order status for demonstration
  const mockOrderStatus = [
    {
      status: "Order Confirmed",
      time: "2:30 PM",
      completed: true,
      icon: CheckCircle,
    },
    {
      status: "Preparing Food",
      time: "2:45 PM",
      completed: true,
      icon: Package,
    },
    {
      status: "Out for Delivery",
      time: "Estimated: 3:15 PM",
      completed: false,
      current: true,
      icon: Truck,
    },
    {
      status: "Delivered",
      time: "Pending",
      completed: false,
      icon: CheckCircle,
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            Track Your Order
            <Button 
              variant="ghost" 
              size="sm"
              onClick={onClose}
              data-testid="button-close-tracking"
            >
              ✕
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Order ID */}
          {order && (
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Order ID</p>
              <p className="font-mono font-semibold">#{order.id?.slice(-8) || "12345678"}</p>
            </div>
          )}

          {/* Order Status Timeline */}
          <div className="space-y-4">
            {mockOrderStatus.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex items-center space-x-3" data-testid={`status-step-${index}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step.completed 
                      ? 'bg-accent text-accent-foreground' 
                      : step.current 
                        ? 'bg-primary text-primary-foreground animate-pulse' 
                        : 'bg-muted text-muted-foreground'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${
                      step.completed 
                        ? 'text-foreground' 
                        : step.current 
                          ? 'text-foreground' 
                          : 'text-muted-foreground'
                    }`}>
                      {step.status}
                    </p>
                    <p className="text-sm text-muted-foreground">{step.time}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Estimated Delivery Time */}
          <div className="bg-muted p-4 rounded-lg text-center">
            <Clock className="w-6 h-6 mx-auto mb-2 text-primary" />
            <p className="font-semibold">Estimated Delivery</p>
            <p className="text-sm text-muted-foreground">15-20 minutes</p>
          </div>

          {/* Map Placeholder */}
          <div className="h-48 bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-muted-foreground">Live tracking map</p>
              <p className="text-sm text-muted-foreground">
                Google Maps integration would be implemented here
              </p>
            </div>
          </div>

          {/* Delivery Details */}
          <div className="border-t border-border pt-4">
            <h4 className="font-semibold mb-2">Delivery Details</h4>
            <div className="space-y-1 text-sm">
              <p className="text-muted-foreground">Delivery Address:</p>
              <p>{order?.deliveryAddress || "123 Main Street, City, State 12345"}</p>
              {order?.deliveryNotes && (
                <>
                  <p className="text-muted-foreground mt-2">Special Instructions:</p>
                  <p>{order.deliveryNotes}</p>
                </>
              )}
            </div>
          </div>

          {/* Contact Options */}
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              className="flex-1"
              data-testid="button-contact-restaurant"
            >
              Contact Restaurant
            </Button>
            <Button 
              variant="outline" 
              className="flex-1"
              data-testid="button-contact-driver"
            >
              Contact Driver
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
