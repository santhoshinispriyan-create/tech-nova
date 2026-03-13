import { Button } from "@/components/ui/button";
import { Link, useSearch } from "@tanstack/react-router";
import { CheckCircle, Package, ShoppingBag } from "lucide-react";

export default function OrderConfirmationPage() {
  const search = useSearch({ strict: false }) as { orderId?: string };
  const orderId = search?.orderId ?? "—";

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 sm:px-6 max-w-2xl">
        <div
          data-ocid="order.confirmation.panel"
          className="glass-card rounded-3xl p-10 sm:p-14 text-center space-y-6"
        >
          {/* Big animated checkmark */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-cyan/10 flex items-center justify-center">
                <CheckCircle
                  className="w-14 h-14 text-cyan"
                  strokeWidth={1.5}
                />
              </div>
              <div className="absolute inset-0 rounded-full bg-cyan/5 animate-ping" />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-3xl sm:text-4xl font-bold">
              Order Placed{" "}
              <span className="text-gradient-cyan">Successfully!</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Thank you for shopping with TECH NOVA.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5 text-left space-y-3">
            <div className="flex items-center gap-3">
              <Package className="w-5 h-5 text-cyan shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">Order ID</p>
                <p className="font-display font-bold text-lg text-foreground">
                  #{orderId}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-5 h-5 text-cyan shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">
                  Estimated Delivery
                </p>
                <p className="font-semibold text-sm text-foreground">
                  3–5 Business Days
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            We&apos;ve received your order and are getting it ready for
            dispatch. You&apos;ll receive a confirmation on your email shortly.
          </p>

          <Link to="/products">
            <Button
              data-ocid="order.continue.button"
              size="lg"
              className="bg-cyan text-background hover:bg-cyan-bright font-bold btn-glow w-full sm:w-auto px-10"
            >
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
