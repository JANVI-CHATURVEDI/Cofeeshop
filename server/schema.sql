CREATE TABLE IF NOT EXISTS checkout_orders (
  receipt text PRIMARY KEY,
  token_hash text NOT NULL UNIQUE,
  intent_hash text NOT NULL,
  razorpay_order_id text NOT NULL UNIQUE,
  payment_id text UNIQUE,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'failed', 'paid')),
  amount_paise integer NOT NULL CHECK (amount_paise > 0),
  currency text NOT NULL CHECK (currency = 'INR'),
  coupon text,
  email text NOT NULL,
  phone text NOT NULL,
  customer jsonb NOT NULL,
  lines jsonb NOT NULL,
  delivery_method text NOT NULL CHECK (delivery_method IN ('standard', 'express')),
  created_at timestamptz NOT NULL DEFAULT now(),
  paid_at timestamptz
);

CREATE INDEX IF NOT EXISTS checkout_orders_email ON checkout_orders (email);
CREATE INDEX IF NOT EXISTS checkout_orders_phone ON checkout_orders (phone);

CREATE TABLE IF NOT EXISTS checkout_webhook_events (
  event_id text PRIMARY KEY,
  received_at timestamptz NOT NULL DEFAULT now()
);
