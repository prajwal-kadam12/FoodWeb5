import { useEffect, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest, queryClient } from "@/lib/queryClient";
import AdminHeader from "@/components/admin/admin-header";
import AdminNavigation from "@/components/admin/admin-navigation";
import OfferFormModal from "@/components/admin/offer-form-modal";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Percent, Gift } from "lucide-react";

export default function AdminOffers() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const [offerModalOpen, setOfferModalOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState<any>(null);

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

  const { data: offers, isLoading: offersLoading } = useQuery({
    queryKey: ["/api/offers"],
    enabled: isAuthenticated && user?.role === 'admin',
  });

  const deleteOfferMutation = useMutation({
    mutationFn: async (offerId: string) => {
      return await apiRequest("DELETE", `/api/offers/${offerId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/offers"] });
      toast({
        title: "Success",
        description: "Offer deleted successfully",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Error",
        description: "Failed to delete offer",
        variant: "destructive",
      });
    },
  });

  const handleDeleteOffer = (offerId: string) => {
    if (confirm("Are you sure you want to delete this offer?")) {
      deleteOfferMutation.mutate(offerId);
    }
  };

  const handleEditOffer = (offer: any) => {
    setEditingOffer(offer);
    setOfferModalOpen(true);
  };

  const handleAddOffer = () => {
    setEditingOffer(null);
    setOfferModalOpen(true);
  };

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
      <AdminNavigation activeTab="offers" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Offers & Discounts</h2>
          <Button 
            onClick={handleAddOffer}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-testid="button-create-offer"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Offer
          </Button>
        </div>

        {offersLoading ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offers?.map((offer: any) => (
              <Card key={offer.id} className="relative" data-testid={`card-offer-${offer.id}`}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-lg ${
                      offer.discountType === 'percentage' ? 'bg-primary/10' :
                      offer.discountType === 'fixed' ? 'bg-accent/10' :
                      'bg-blue-500/10'
                    }`}>
                      {offer.discountType === 'free_delivery' ? (
                        <Gift className={`w-6 h-6 ${
                          offer.discountType === 'percentage' ? 'text-primary' :
                          offer.discountType === 'fixed' ? 'text-accent' :
                          'text-blue-500'
                        }`} />
                      ) : (
                        <Percent className={`w-6 h-6 ${
                          offer.discountType === 'percentage' ? 'text-primary' :
                          offer.discountType === 'fixed' ? 'text-accent' :
                          'text-blue-500'
                        }`} />
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditOffer(offer)}
                        className="text-primary hover:text-primary/80"
                        data-testid={`button-edit-offer-${offer.id}`}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteOffer(offer.id)}
                        className="text-destructive hover:text-destructive/80"
                        disabled={deleteOfferMutation.isPending}
                        data-testid={`button-delete-offer-${offer.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <h3 className="font-semibold text-lg mb-2">{offer.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{offer.description}</p>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Discount:</span>
                      <span className="font-semibold">
                        {offer.discountType === 'percentage' ? `${offer.discountValue}%` :
                         offer.discountType === 'fixed' ? `$${offer.discountValue}` :
                         'Free Delivery'}
                      </span>
                    </div>
                    {offer.minOrderAmount && (
                      <div className="flex justify-between">
                        <span>Min Order:</span>
                        <span>${offer.minOrderAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Valid Until:</span>
                      <span>{new Date(offer.validUntil).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex justify-between items-center">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        offer.isActive && new Date(offer.validUntil) > new Date()
                          ? 'bg-accent/10 text-accent' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {offer.isActive && new Date(offer.validUntil) > new Date() ? 'Active' : 'Expired'}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        Used {offer.usageCount || 0} times
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <OfferFormModal
        open={offerModalOpen}
        onClose={() => {
          setOfferModalOpen(false);
          setEditingOffer(null);
        }}
        offer={editingOffer}
      />
    </div>
  );
}
