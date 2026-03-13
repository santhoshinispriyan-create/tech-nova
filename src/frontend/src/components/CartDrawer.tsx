import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useNavigate } from "@tanstack/react-router";
import { ShoppingCart, Trash2, X } from "lucide-react";
import { useCart } from "../contexts/CartContext";
import { getProductImageById } from "../utils/imageMapper";
import type { ProductCategory } from "../utils/imageMapper";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { cartItems, cartTotal, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    onClose();
    navigate({ to: "/checkout" });
  };

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent
        side="right"
        data-ocid="cart.sheet"
        className="w-full sm:max-w-md bg-background/95 backdrop-blur-xl border-l border-border flex flex-col p-0"
      >
        <SheetHeader className="px-6 pt-6 pb-4 border-b border-border">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-display text-lg flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-cyan" />
              <span>Your Cart</span>
              {cartItems.length > 0 && (
                <span className="ml-1 px-2 py-0.5 rounded-full bg-cyan/15 text-cyan text-xs font-semibold">
                  {cartItems.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </SheetTitle>
            <button
              type="button"
              onClick={onClose}
              data-ocid="cart.close_button"
              className="p-1.5 rounded-lg hover:bg-muted/60 transition-colors text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </SheetHeader>

        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-6">
            <div className="w-16 h-16 rounded-full bg-muted/40 flex items-center justify-center">
              <ShoppingCart className="w-8 h-8 text-muted-foreground" />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground mb-1">
                Your cart is empty
              </p>
              <p className="text-sm text-muted-foreground">
                Add some products to get started!
              </p>
            </div>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-6">
              <div className="py-4 space-y-4">
                {cartItems.map((item, idx) => {
                  const img = getProductImageById(
                    item.product.id,
                    item.product.category as unknown as ProductCategory,
                  );
                  const ocidIdx = Math.min(idx + 1, 8);
                  return (
                    <div
                      key={String(item.product.id)}
                      data-ocid={`cart.item.${ocidIdx}`}
                      className="flex gap-3 glass-card rounded-xl p-3"
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-muted/30">
                        <img
                          src={img}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-foreground leading-snug line-clamp-1">
                          {item.product.name}
                        </p>
                        <p className="text-cyan font-bold text-sm mt-0.5">
                          ₹{(item.product.price * 83).toLocaleString("en-IN")}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs text-muted-foreground">
                            Qty: {item.quantity}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            ·
                          </span>
                          <span className="text-xs text-foreground font-medium">
                            ₹
                            {(
                              item.product.price *
                              item.quantity *
                              83
                            ).toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        data-ocid={`cart.delete_button.${ocidIdx}`}
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors shrink-0 self-start"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            <div className="px-6 py-5 border-t border-border space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span className="font-display font-bold text-xl text-foreground">
                  ₹{(cartTotal * 83).toLocaleString("en-IN")}
                </span>
              </div>
              <Separator className="opacity-40" />
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  data-ocid="cart.clear_button"
                  onClick={clearCart}
                  className="flex-shrink-0 border-border text-muted-foreground hover:text-foreground hover:bg-muted/60"
                >
                  <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                  Clear
                </Button>
                <Button
                  data-ocid="cart.checkout_button"
                  onClick={handleCheckout}
                  disabled={cartItems.length === 0}
                  className="flex-1 bg-cyan text-background hover:bg-cyan-bright font-bold btn-glow"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Proceed to Checkout
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
