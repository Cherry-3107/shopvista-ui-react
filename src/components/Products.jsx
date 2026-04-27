import { useState, useEffect, useMemo } from "react";
import {PRODUCTS,CATEGORIES} from '../data/products';
import './Products.css'

//    Badge colour map

const BADGE_COLORS = {
  Popular: { background: "rgba(26,110,255,.1)", color: "#1a6eff" },
  New: { background: "rgba(22,163,74,.1)", color: "#16a34a" },
  Sale: { background: "rgba(225,29,72,.1)", color: "#e11d48" },
};

//    SkeletonCard
function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      {/* Image placeholder */}
      <div className="skeleton-block skeleton-card__image" />

      {/* Text placeholders */}
      <div className="skeleton-card__body">
        <div className="skeleton-block" style={{ height: 18, width: "40%" }} />
        <div className="skeleton-block" style={{ height: 22, width: "70%" }} />
        <div className="skeleton-block" style={{ height: 16, width: "90%" }} />
        <div className="skeleton-block" style={{ height: 16, width: "75%" }} />
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div
            className="skeleton-block"
            style={{ height: 24, width: "30%" }}
          />
          <div
            className="skeleton-block"
            style={{ height: 34, width: "30%" }}
          />
        </div>
      </div>
    </div>
  );
}

//    ProductCard
function ProductCard({ product }) {
  const badgeStyle = BADGE_COLORS[product.badge] ?? null;

  return (
    <article className="product-card">
      {/* Product image */}
      <div className="product-card__image-wrap">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width="400"
          height="220"
        />
      </div>

      {/* Card body */}
      <div className="product-card__body">
        {/* Category pill + optional badge pill */}
        <div className="product-card__tags">
          <span className="product-card__category">{product.category}</span>

          {product.badge && badgeStyle && (
            <span
              className="product-card__badge"
              style={{
                background: badgeStyle.background,
                color: badgeStyle.color,
              }}
            >
              {product.badge}
            </span>
          )}
        </div>

        {/* Name + description */}
        <h4 className="product-card__name">{product.name}</h4>
        <p className="product-card__description">{product.description}</p>

        {/* Price + CTA */}
        <div className="product-card__footer">
          <div>
            <span className="product-card__price">
              ${product.price}
              <span className="product-card__price-period">/mo</span>
            </span>
            <span className="product-card__old-price">${product.oldPrice}</span>
          </div>

          <button className="btn-card">Learn More</button>
        </div>
      </div>
    </article>
  );
}

//    NoResults
function NoResults({ query, category }) {
  return (
    <div className="no-results">
      <div className="no-results__icon" aria-hidden="true">
        🔍
      </div>
      <h3 className="no-results__heading">No results found</h3>
      <p className="no-results__text">
        No products match {query && <strong>"{query}"</strong>}
        {category !== "All" && (
          <>
            {" "}
            in <strong>{category}</strong>
          </>
        )}
        . Try a different search or category.
      </p>
    </div>
  );
}

//    Products
export default function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [isLoading, setIsLoading] = useState(true);

  // Simulate an API call by waiting 1.6 s before showing products
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1600);
    return () => clearTimeout(timer); // cleanup on unmount
  }, []);

  // Filter products whenever search text or selected category changes.
  // useMemo avoids recalculating on every render.
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const nameMatches = product.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const categoryMatches =
        category === "All" || product.category === category;
      return nameMatches && categoryMatches;
    });
  }, [search, category]);

  return (
    <section
      id="products"
      className="products"
      aria-labelledby="products-heading"
    >
      <div className="products__container">
        {/* Section header */}
        <div className="products__header">
          <div>
            <p className="section-label">Latest at eGov</p>
            <h2 id="products-heading" className="section-title">
              Solutions for every department
            </h2>
          </div>
        </div>

        {/* Search bar + category filter buttons */}
        <div className="products__controls">
          {/* Search input */}
          <div className="products__search-wrap">
            <span className="products__search-icon" aria-hidden="true">
              🔍
            </span>
            <input
              type="search"
              className="products__search-input"
              placeholder="Search products…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search products"
            />
          </div>

          {/* Category filter pills */}
          <div
            className="products__filter-group"
            role="group"
            aria-label="Filter by category"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${category === cat ? "filter-btn--active" : ""}`}
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product grid — shows skeletons, cards, or empty state */}
        <div className="products__grid">
          {isLoading ? (
            // Loading state: 8 skeleton placeholders
            Array.from({ length: 8 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))
          ) : filteredProducts.length > 0 ? (
            // Normal state: render matching products
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            // Empty state: no products match the filters
            <NoResults query={search} category={category} />
          )}
        </div>

        {/* Result count — only shown when we have results and loading is done */}
        {!isLoading && filteredProducts.length > 0 && (
          <p className="products__count">
            Showing <strong>{filteredProducts.length}</strong> of{" "}
            <strong>{PRODUCTS.length}</strong> products
          </p>
        )}
      </div>
    </section>
  );
}
