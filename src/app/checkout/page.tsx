"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cartStore";
import { useRouter } from "next/navigation";
import Image from "next/image";

type Step = "shipping" | "payment" | "confirm";

export default function CheckoutPage() {
  const { items, total, clearCart } = useCartStore();
  const router = useRouter();
  const [step, setStep] = useState<Step>("shipping");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    email: "",
    name: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
  });

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          total: total(),
          email: form.email,
          address: {
            name: form.name,
            street: form.street,
            city: form.city,
            state: form.state,
            zip: form.zip,
            country: form.country,
          },
        }),
      });
      clearCart();
      router.push("/");
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Your cart is empty</p>
          <a href="/products" className="text-accent hover:underline">
            Continue shopping
          </a>
        </div>
      </div>
    );
  }

  const steps: { key: Step; label: string }[] = [
    { key: "shipping", label: "Shipping" },
    { key: "payment", label: "Payment" },
    { key: "confirm", label: "Confirm" },
  ];

  const inputClass =
    "w-full bg-muted border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors";

  return (
    <div className="py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="font-heading font-bold text-3xl mb-8">Checkout</h1>

        {/* Steps indicator */}
        <div className="flex items-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={s.key} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                  step === s.key
                    ? "bg-accent text-background"
                    : steps.findIndex((x) => x.key === step) > i
                      ? "bg-accent/20 text-accent"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {i + 1}
              </div>
              <span
                className={`text-sm ${
                  step === s.key ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {s.label}
              </span>
              {i < steps.length - 1 && (
                <div className="w-12 h-px bg-border mx-2" />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === "shipping" && (
            <motion.div
              key="shipping"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <input
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="Email"
                type="email"
                className={inputClass}
              />
              <input
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Full name"
                className={inputClass}
              />
              <input
                value={form.street}
                onChange={(e) => updateField("street", e.target.value)}
                placeholder="Street address"
                className={inputClass}
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  value={form.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  placeholder="City"
                  className={inputClass}
                />
                <input
                  value={form.state}
                  onChange={(e) => updateField("state", e.target.value)}
                  placeholder="State"
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input
                  value={form.zip}
                  onChange={(e) => updateField("zip", e.target.value)}
                  placeholder="ZIP code"
                  className={inputClass}
                />
                <input
                  value={form.country}
                  onChange={(e) => updateField("country", e.target.value)}
                  placeholder="Country"
                  className={inputClass}
                />
              </div>
              <button
                onClick={() => setStep("payment")}
                disabled={!form.email || !form.name || !form.street}
                className="w-full bg-accent text-background py-3 rounded-button font-medium hover:opacity-90 transition-opacity disabled:opacity-30 mt-4"
              >
                Continue to Payment
              </button>
            </motion.div>
          )}

          {step === "payment" && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="bg-muted/50 border border-border rounded-card p-4 mb-4">
                <p className="text-sm text-muted-foreground">
                  Stripe integration placeholder — connect your Stripe account to enable live payments.
                </p>
              </div>
              <input
                value={form.cardNumber}
                onChange={(e) => updateField("cardNumber", e.target.value)}
                placeholder="Card number"
                className={inputClass}
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  value={form.cardExpiry}
                  onChange={(e) => updateField("cardExpiry", e.target.value)}
                  placeholder="MM/YY"
                  className={inputClass}
                />
                <input
                  value={form.cardCvc}
                  onChange={(e) => updateField("cardCvc", e.target.value)}
                  placeholder="CVC"
                  className={inputClass}
                />
              </div>
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => setStep("shipping")}
                  className="flex-1 border border-border py-3 rounded-button text-sm hover:bg-muted transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep("confirm")}
                  className="flex-1 bg-accent text-background py-3 rounded-button font-medium hover:opacity-90 transition-opacity"
                >
                  Review Order
                </button>
              </div>
            </motion.div>
          )}

          {step === "confirm" && (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="bg-card border border-border rounded-card p-6 space-y-4">
                <h3 className="font-heading font-semibold">Order Summary</h3>
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      {item.product.images[0] && (
                        <Image src={item.product.images[0]} alt="" fill className="object-cover" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium">
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                ))}
                <div className="pt-4 border-t border-border flex justify-between">
                  <span className="font-medium">Total</span>
                  <span className="font-heading font-bold text-accent text-lg">
                    ${total().toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="bg-card border border-border rounded-card p-6">
                <h3 className="font-heading font-semibold mb-2">Shipping to</h3>
                <p className="text-sm text-muted-foreground">
                  {form.name}<br />
                  {form.street}<br />
                  {form.city}, {form.state} {form.zip}<br />
                  {form.country}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep("payment")}
                  className="flex-1 border border-border py-3 rounded-button text-sm hover:bg-muted transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="flex-1 bg-accent text-background py-3 rounded-button font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {submitting ? "Placing Order..." : "Place Order"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
