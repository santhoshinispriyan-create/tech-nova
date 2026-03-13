import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import {
  CreditCard,
  Loader2,
  Lock,
  MapPin,
  Package,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../contexts/CartContext";
import { useActor } from "../hooks/useActor";
import { getProductImageById } from "../utils/imageMapper";
import type { ProductCategory } from "../utils/imageMapper";

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { actor } = useActor();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const totalINR = cartTotal * 83;
  const shippingINR = totalINR > 50000 ? 0 : 99;
  const grandTotal = totalINR + shippingINR;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) {
      toast.error("Not connected. Please try again.");
      return;
    }
    if (cartItems.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    setSubmitting(true);
    try {
      const orderItems = cartItems.map((item) => ({
        productId: item.product.id,
        quantity: BigInt(item.quantity),
        price: item.product.price,
      }));

      const orderId = await actor.placeOrder(
        fullName,
        email,
        `${address}, ${city} - ${pincode}`,
        paymentMethod === "cod" ? "Cash on Delivery" : "Credit/Debit Card",
        orderItems,
        grandTotal / 83,
        new Date().toISOString(),
      );

      clearCart();
      navigate({
        to: "/order-confirmation",
        search: { orderId: String(orderId) },
      });
    } catch (err) {
      console.error(err);
      toast.error("Failed to place order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="mb-8">
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-2">
            Check<span className="text-gradient-cyan">out</span>
          </h1>
          <p className="text-muted-foreground">Complete your order securely</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left: Form */}
            <div className="lg:col-span-3 space-y-8">
              {/* Contact Info */}
              <div className="glass-card rounded-2xl p-6 space-y-5">
                <h2 className="font-display font-bold text-lg flex items-center gap-2">
                  <Package className="w-5 h-5 text-cyan" />
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      data-ocid="checkout.name.input"
                      placeholder="Rahul Sharma"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="bg-muted/50 border-border focus:border-cyan/60"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      data-ocid="checkout.email.input"
                      placeholder="rahul@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-muted/50 border-border focus:border-cyan/60"
                    />
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      data-ocid="checkout.phone.input"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="bg-muted/50 border-border focus:border-cyan/60"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="glass-card rounded-2xl p-6 space-y-5">
                <h2 className="font-display font-bold text-lg flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-cyan" />
                  Delivery Address
                </h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="address">Street Address</Label>
                    <Textarea
                      id="address"
                      data-ocid="checkout.address.textarea"
                      placeholder="Flat no., Building name, Street..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                      rows={3}
                      className="bg-muted/50 border-border focus:border-cyan/60 resize-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        data-ocid="checkout.city.input"
                        placeholder="Mumbai"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                        className="bg-muted/50 border-border focus:border-cyan/60"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pincode">Pincode</Label>
                      <Input
                        id="pincode"
                        data-ocid="checkout.pincode.input"
                        placeholder="400001"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        required
                        maxLength={6}
                        className="bg-muted/50 border-border focus:border-cyan/60"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="glass-card rounded-2xl p-6 space-y-5">
                <h2 className="font-display font-bold text-lg flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-cyan" />
                  Payment Method
                </h2>
                <RadioGroup
                  data-ocid="checkout.payment.select"
                  value={paymentMethod}
                  onValueChange={setPaymentMethod}
                  className="space-y-3"
                >
                  <label
                    htmlFor="cod"
                    className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === "cod"
                        ? "border-cyan/60 bg-cyan/5"
                        : "border-border bg-muted/30 hover:bg-muted/50"
                    }`}
                  >
                    <RadioGroupItem value="cod" id="cod" />
                    <Truck className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-semibold text-sm">Cash on Delivery</p>
                      <p className="text-xs text-muted-foreground">
                        Pay when your order arrives
                      </p>
                    </div>
                  </label>
                  <label
                    htmlFor="card"
                    className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === "card"
                        ? "border-cyan/60 bg-cyan/5"
                        : "border-border bg-muted/30 hover:bg-muted/50"
                    }`}
                  >
                    <RadioGroupItem value="card" id="card" />
                    <CreditCard className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-semibold text-sm">
                        Credit / Debit Card
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Visa, Mastercard, RuPay
                      </p>
                    </div>
                  </label>
                </RadioGroup>

                {paymentMethod === "card" && (
                  <div className="space-y-4 pt-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Lock className="w-3.5 h-3.5" />
                      Mock card entry — no actual processing
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        data-ocid="checkout.card_number.input"
                        placeholder="1234 5678 9012 3456"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        maxLength={19}
                        className="bg-muted/50 border-border focus:border-cyan/60 font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="cardExpiry">Expiry (MM/YY)</Label>
                        <Input
                          id="cardExpiry"
                          data-ocid="checkout.card_expiry.input"
                          placeholder="12/27"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          maxLength={5}
                          className="bg-muted/50 border-border focus:border-cyan/60 font-mono"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cardCvv">CVV</Label>
                        <Input
                          id="cardCvv"
                          data-ocid="checkout.card_cvv.input"
                          placeholder="•••"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          maxLength={4}
                          type="password"
                          className="bg-muted/50 border-border focus:border-cyan/60 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Order Summary */}
            <div className="lg:col-span-2">
              <div className="glass-card rounded-2xl p-6 sticky top-24">
                <h2 className="font-display font-bold text-lg flex items-center gap-2 mb-5">
                  <ShoppingBag className="w-5 h-5 text-cyan" />
                  Order Summary
                </h2>

                <div className="space-y-3 max-h-72 overflow-y-auto pr-1 mb-4">
                  {cartItems.map((item) => {
                    const img = getProductImageById(
                      item.product.id,
                      item.product.category as unknown as ProductCategory,
                    );
                    return (
                      <div
                        key={String(item.product.id)}
                        className="flex gap-3 items-center"
                      >
                        <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-muted/30">
                          <img
                            src={img}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold leading-snug line-clamp-1">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <span className="text-sm font-bold text-cyan shrink-0">
                          ₹
                          {(
                            item.product.price *
                            item.quantity *
                            83
                          ).toLocaleString("en-IN")}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <Separator className="opacity-40 my-4" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{totalINR.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>
                      {shippingINR === 0 ? (
                        <span className="text-green-600 font-medium">Free</span>
                      ) : (
                        `₹${shippingINR.toLocaleString("en-IN")}`
                      )}
                    </span>
                  </div>
                </div>

                <Separator className="opacity-40 my-4" />

                <div className="flex justify-between items-center mb-6">
                  <span className="font-display font-bold text-base">
                    Total
                  </span>
                  <span className="font-display font-bold text-2xl text-gradient-cyan">
                    ₹{grandTotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <Button
                  type="submit"
                  data-ocid="checkout.submit_button"
                  disabled={submitting || cartItems.length === 0}
                  className="w-full bg-cyan text-background hover:bg-cyan-bright font-bold text-base py-6 btn-glow"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Placing Order…
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 mr-2" />
                      Place Order · ₹{grandTotal.toLocaleString("en-IN")}
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center mt-3">
                  Estimated delivery: 3–5 business days
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
