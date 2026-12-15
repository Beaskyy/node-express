
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  customer_id UUID NOT NULL
    REFERENCES customers(id)
    ON DELETE RESTRICT,

  service VARCHAR(100) NOT NULL,

  quantity INTEGER NOT NULL
    CHECK (quantity > 0),

  status VARCHAR(20) NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'processing', 'ready', 'completed')),

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);