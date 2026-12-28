-- One row for every rating the extension runs. Run this once in a new database.
--
-- Nothing here says who ran a rating or which product it was: no user or
-- install ID, no IP address, no product ID, name, link or price. The privacy
-- policy promises that, and Chrome Web Store rules depend on it, so a new
-- column must not break it.
CREATE TABLE IF NOT EXISTS ratings (
  id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  rated_at      timestamptz NOT NULL DEFAULT now(),
  store         text        NOT NULL,  -- amazon, walmart, ebay or etsy
  grade         text,                  -- A, B, C, D or F. NULL: not enough data to grade
  score         smallint,              -- 0 to 100. NULL when there is no grade
  review_score  smallint,              -- the review half of the score. NULL under 5 reviews
  reviews_read  smallint    NOT NULL,  -- capped at 100, so it can't hint at the product
  review_source text        NOT NULL,  -- product, or buyer (an eBay listing's buyer reviews)
  avg_stars     real,                  -- to one decimal. NULL with no star data
  verified_pct  smallint,              -- share of verified purchases. NULL with no reviews
  suspicious    smallint    NOT NULL,  -- reviews that looked suspicious
  flags         text[]      NOT NULL,  -- type:severity, for example REVIEW_BURST:high
  reddit_posts  smallint    NOT NULL,
  reddit_score  smallint,              -- NULL when Reddit had nothing
  version       text        NOT NULL   -- extension version
);

CREATE INDEX IF NOT EXISTS ratings_rated_at ON ratings (rated_at);
