const express = require("express");
const Stripe = require("stripe");
const path = require("path");

const app = express();
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const PORT = process.env.PORT || 4242;

const PRODUCTS = {
  "Marsh Roots Hat": { amount: 2800, image: "/marsh-roots-hat.svg" },
  "Low Country Hat": { amount: 2800, image: "/low-country-hat.svg" },
  "Backwater Tee": { amount: 2600, image: "/backwater-tee.svg" },
  "Mallard Tee": { amount: 2600, image: "/mallard-tee.svg" },
  "Tide Line Hoodie": { amount: 5200, image: "/tide-line-hoodie.svg" },
  "Coastal Breeze Hoodie": { amount: 5200, image: "/coastal-breeze-hoodie.svg" }
};

app.use(express.json());
app.use(express.static(__dirname));

app.post("/create-checkout-session", async (req, res) => {
  try {
    const items = Array.isArray(req.body.items) ? req.body.items : [];
    if (!items.length) return res.status(400).json({ error: "Your cart is empty." });

    const line_items = items.map(item => {
      const product = PRODUCTS[item.name];
      const quantity = Math.max(1, Math.min(10, Number(item.quantity) || 1));
      if (!product) throw new Error(`Unknown product: ${item.name}`);

      return {
        price_data: {
          currency: "usd",
          product_data: {
            name: item.name,
            images: []
          },
          unit_amount: product.amount
        },
        quantity
      };
    });

    const origin = `${req.protocol}://${req.get("host")}`;
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      billing_address_collection: "auto",
      shipping_address_collection: {
        allowed_countries: ["US"]
      },
      phone_number_collection: { enabled: true },
      success_url: `${origin}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/shop.html?checkout=cancelled`,
      allow_promotion_codes: true
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Unable to start checkout. Check your Stripe configuration." });
  }
});

app.listen(PORT, () => {
  console.log(`MarshLand Outfitters running at http://localhost:${PORT}`);
});
