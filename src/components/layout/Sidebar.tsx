"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ChatWindow from "@/components/ai/ChatWindow";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-[280px] bg-card border-r border-border flex-col z-50">
        <div className="p-4 border-b border-border">
          <h2 className="font-heading font-semibold text-sm uppercase tracking-wider text-muted-foreground">
            AI Assistant
          </h2>
        </div>
        <ChatWindow />
      </aside>

      {/* Mobile floating button */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden fixed bottom-6 left-6 z-50 w-14 h-14 bg-accent text-background rounded-full flex items-center justify-center shadow-lg shadow-accent/20 hover:scale-105 transition-transform"
      >
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="md:hidden fixed inset-0 bg-black/60 z-50"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="md:hidden fixed left-0 top-0 bottom-0 w-[320px] bg-card border-r border-border flex flex-col z-50"
            >
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h2 className="font-heading font-semibold text-sm uppercase tracking-wider text-muted-foreground">
                  AI Assistant
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <ChatWindow />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
