import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { insertOfferSchema } from "@shared/schema";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const offerFormSchema = insertOfferSchema.extend({
  discountValue: z.string().min(1, "Discount value is required"),
  minOrderAmount: z.string().optional(),
  maxDiscountAmount: z.string().optional(),
  validUntil: z.string().min(1, "Valid until date is required"),
});

type OfferFormData = z.infer<typeof offerFormSchema>;

interface OfferFormModalProps {
  open: boolean;
  onClose: () => void;
  offer?: any;
}

export default function OfferFormModal({ 
  open, 
  onClose, 
  offer 
}: OfferFormModalProps) {
  const { toast } = useToast();
  const isEditing = !!offer;

  const form = useForm<OfferFormData>({
    resolver: zodResolver(offerFormSchema),
    defaultValues: {
      title: "",
      description: "",
      discountType: "percentage",
      discountValue: "",
      minOrderAmount: "",
      maxDiscountAmount: "",
      isActive: true,
      validUntil: "",
    },
  });

  useEffect(() => {
    if (offer) {
      form.reset({
        title: offer.title || "",
        description: offer.description || "",
        discountType: offer.discountType || "percentage",
        discountValue: offer.discountValue?.toString() || "",
        minOrderAmount: offer.minOrderAmount?.toString() || "",
        maxDiscountAmount: offer.maxDiscountAmount?.toString() || "",
        isActive: offer.isActive ?? true,
        validUntil: offer.validUntil ? new Date(offer.validUntil).toISOString().split('T')[0] : "",
      });
    } else {
      form.reset({
        title: "",
        description: "",
        discountType: "percentage",
        discountValue: "",
        minOrderAmount: "",
        maxDiscountAmount: "",
        isActive: true,
        validUntil: "",
      });
    }
  }, [offer, form]);

  const createOfferMutation = useMutation({
    mutationFn: async (data: OfferFormData) => {
      const formattedData = {
        ...data,
        discountValue: data.discountValue,
        minOrderAmount: data.minOrderAmount || undefined,
        maxDiscountAmount: data.maxDiscountAmount || undefined,
        validUntil: new Date(data.validUntil).toISOString(),
      };
      
      const url = isEditing ? `/api/offers/${offer.id}` : "/api/offers";
      const method = isEditing ? "PUT" : "POST";
      return await apiRequest(method, url, formattedData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/offers"] });
      toast({
        title: "Success",
        description: isEditing ? "Offer updated successfully" : "Offer created successfully",
      });
      onClose();
      form.reset();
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
        description: isEditing ? "Failed to update offer" : "Failed to create offer",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: OfferFormData) => {
    createOfferMutation.mutate(data);
  };

  const watchDiscountType = form.watch("discountType");

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Offer" : "Create New Offer"}
          </DialogTitle>
          <DialogDescription>
            {isEditing 
              ? "Update promotional offer details and settings"
              : "Create a new promotional offer for your customers"
            }
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Offer Title</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Enter offer title" 
                      {...field} 
                      data-testid="input-offer-title"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Enter offer description" 
                      className="min-h-[80px]"
                      {...field} 
                      value={field.value || ""}
                      data-testid="textarea-offer-description"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="discountType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Discount Type</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-discount-type">
                          <SelectValue placeholder="Select discount type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="percentage">Percentage</SelectItem>
                        <SelectItem value="fixed">Fixed Amount</SelectItem>
                        <SelectItem value="free_delivery">Free Delivery</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="discountValue"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Discount Value {watchDiscountType === "percentage" ? "(%)" : 
                      watchDiscountType === "fixed" ? "($)" : ""}
                    </FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        step={watchDiscountType === "fixed" ? "0.01" : "1"}
                        placeholder={
                          watchDiscountType === "percentage" ? "10" :
                          watchDiscountType === "fixed" ? "5.00" : "0"
                        }
                        disabled={watchDiscountType === "free_delivery"}
                        {...field} 
                        data-testid="input-discount-value"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="minOrderAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Minimum Order Amount ($)</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        step="0.01" 
                        placeholder="25.00" 
                        {...field} 
                        data-testid="input-min-order-amount"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="maxDiscountAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Maximum Discount Amount ($)</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        step="0.01" 
                        placeholder="50.00" 
                        {...field} 
                        data-testid="input-max-discount-amount"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="validUntil"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Valid Until</FormLabel>
                  <FormControl>
                    <Input 
                      type="date" 
                      {...field} 
                      data-testid="input-valid-until"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="isActive"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value || false}
                      onCheckedChange={field.onChange}
                      data-testid="checkbox-offer-active"
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Active Offer</FormLabel>
                    <p className="text-sm text-muted-foreground">
                      Offer will be available to customers when active
                    </p>
                  </div>
                </FormItem>
              )}
            />

            <div className="flex justify-end space-x-4 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={onClose}
                data-testid="button-cancel-offer"
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                disabled={createOfferMutation.isPending}
                data-testid="button-save-offer"
              >
                {createOfferMutation.isPending 
                  ? (isEditing ? "Updating..." : "Creating...") 
                  : (isEditing ? "Update Offer" : "Create Offer")
                }
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
