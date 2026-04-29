"use client";

import { useState } from "react";
import { Order } from "@/lib/types";

interface OrdersTableProps {
  orders: Order[];
  onStatusChange: (orderId: string, status: string) => void;
}

const STATUS_OPTIONS = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

const statusColors: Record<string, string> = {
  pending: "bg-yellow-500/10 text-yellow-500",
  confirmed: "bg-blue-500/10 text-blue-500",
  shipped: "bg-purple-500/10 text-purple-500",
  delivered: "bg-green-500/10 text-green-500",
  cancelled: "bg-red-500/10 text-red-400",
};

export default function OrdersTable({ orders, onStatusChange }: OrdersTableProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      {orders.length === 0 && (
        <p className="text-center text-muted-foreground py-12">No orders yet</p>
      )}

      {orders.map((order) => (
        <div key={order.id} className="bg-card border border-border rounded-card overflow-hidden">
          <button
            onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <span className="text-xs text-muted-foreground font-mono">
                {order.id.slice(0, 8)}...
              </span>
              <span className="text-sm">{order.email}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[order.status] || ""}`}>
                {order.status}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">${order.total.toLocaleString()}</span>
              <span className="text-xs text-muted-foreground">
                {new Date(order.createdAt).toLocaleDateString()}
              </span>
            </div>
          </button>

          {expandedId === order.id && (
            <div className="px-4 pb-4 border-t border-border pt-4 space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground text-xs mb-1">Shipping Address</p>
                  <p>{order.address.name}</p>
                  <p className="text-muted-foreground">
                    {order.address.street}, {order.address.city}, {order.address.state}{" "}
                    {order.address.zip}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs mb-1">Items</p>
                  {order.items.map((item, i) => (
                    <p key={i} className="text-sm">
                      {item.product.name} × {item.quantity}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Status:</span>
                <select
                  value={order.status}
                  onChange={(e) => onStatusChange(order.id, e.target.value)}
                  className="bg-muted border border-border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-accent"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
