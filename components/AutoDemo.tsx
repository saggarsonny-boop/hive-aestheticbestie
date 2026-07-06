"use client";

import { useEffect, useState } from "react";

const demoInput = "I feel like a rainy Tuesday";

export default function AutoDemo({ storageKey, onFinish }: { storageKey: string; onFinish: (demoInput: string) => void }) {
  const [visible, setVisible] = useState(false);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (window.localStorage.getItem(storageKey)) return;

    setVisible(true);
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTyped(demoInput.slice(0, index));
      if (index >= demoInput.length) {
        window.clearInterval(timer);
        onFinish(demoInput);
        window.setTimeout(() => {
          window.localStorage.setItem(storageKey, "1");
          setVisible(false);
        }, 8000);
      }
    }, 70);

    return () => window.clearInterval(timer);
  }, [onFinish, storageKey]);

  if (!visible) return null;

  return (
    <aside className="overlay demo" aria-live="polite">
      <h3>Auto Demo</h3>
      <p>{typed}</p>
    </aside>
  );
}


<!-- Stripe Checkout Block -->
<div id="stripe-checkout-cta" style="margin: 2rem auto; padding: 2rem; border-radius: 12px; background: rgba(59,130,246,0.05); border: 1px solid rgba(59,130,246,0.2); text-align: center; font-family: sans-serif; max-width: 600px;">
    <h3 style="margin-top: 0; color: #fff;">Activate Premium License</h3>
    <p style="color: #9ca3af; font-size: 0.95rem; margin-bottom: 1.5rem;">Get instant access to all advanced capabilities and integration features.</p>
    <a href="https://buy.stripe.com/6oU00lb2L6F37bIazv0RG0J" target="_blank" style="display: inline-block; padding: 0.8rem 2rem; background: #3b82f6; color: #fff; font-weight: bold; border-radius: 8px; text-decoration: none; transition: background 0.2s;">Unlock Now</a>
</div>
