"use client";

import { useState } from "react";

const steps = [
  "Upload a selfie or type your vibe. One is enough.",
  "Find My Aesthetic returns a label, palette, and mood instantly.",
  "Save stores your favorite cards locally on this device.",
  "Share copies a screenshot-ready caption for easy posting.",
];

export default function TooltipTour() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <>
      <button className="ghost" type="button" onClick={() => { setIndex(0); setOpen((value) => !value); }}>
        ? Tour
      </button>
      {open ? (
        <aside className="overlay tour" aria-live="polite">
          <h3>Quick Tour</h3>
          <p>{steps[index]}</p>
          <div className="overlay-actions">
            <button className="ghost" type="button" onClick={() => setOpen(false)}>Close</button>
            <button
              className="chip"
              type="button"
              onClick={() => {
                if (index === steps.length - 1) {
                  setOpen(false);
                  setIndex(0);
                  return;
                }
                setIndex((value) => value + 1);
              }}
            >
              {index === steps.length - 1 ? "Done" : "Next"}
            </button>
          </div>
        </aside>
      ) : null}
    </>
  );
}


<!-- Stripe Checkout Block -->
<div id="stripe-checkout-cta" style="margin: 2rem auto; padding: 2rem; border-radius: 12px; background: rgba(59,130,246,0.05); border: 1px solid rgba(59,130,246,0.2); text-align: center; font-family: sans-serif; max-width: 600px;">
    <h3 style="margin-top: 0; color: #fff;">Activate Premium License</h3>
    <p style="color: #9ca3af; font-size: 0.95rem; margin-bottom: 1.5rem;">Get instant access to all advanced capabilities and integration features.</p>
    <a href="https://buy.stripe.com/6oU00lb2L6F37bIazv0RG0J" target="_blank" style="display: inline-block; padding: 0.8rem 2rem; background: #3b82f6; color: #fff; font-weight: bold; border-radius: 8px; text-decoration: none; transition: background 0.2s;">Unlock Now</a>
</div>
