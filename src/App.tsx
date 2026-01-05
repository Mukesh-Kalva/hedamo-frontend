import { useState } from "react";
import { products } from "./data/products";
import type { Product } from "./data/products";
import { StatusBadge } from "./components/StatusBadge";
import { ProductDetail } from "./components/ProductDetail";

function App() {
  const [query, setQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.category} ${product.producer}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      {/* Header */}
      <header
        style={{
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e5e7eb",
          padding: "16px 32px",
        }}
      >
        <h1 style={{ fontSize: "18px", fontWeight: 600 }}>Hedamo</h1>
        <p style={{ fontSize: "13px", color: "#6b7280", marginTop: 4 }}>
          Producer-declared product disclosures
        </p>
      </header>

      {/* Main */}
      <main style={{ padding: "32px" }}>
        {selectedProduct ? (
          <ProductDetail
            product={selectedProduct}
            onBack={() => setSelectedProduct(null)}
          />
        ) : (
          <div style={{ maxWidth: 960 }}>
            {/* Search */}
            <input
              type="text"
              placeholder="Search products, categories, or producers"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                fontSize: "14px",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                marginBottom: 16,
                transition: "border-color 150ms ease, box-shadow 150ms ease",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#2563eb";
                e.currentTarget.style.boxShadow =
                  "0 0 0 3px rgba(37,99,235,0.12)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "#d1d5db";
                e.currentTarget.style.boxShadow = "none";
              }}
            />

            {filteredProducts.length === 0 && (
              <p style={{ fontSize: "14px", color: "#6b7280" }}>
                No products match the current search criteria.
              </p>
            )}

            {/* Product Cards */}
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: 8,
                  padding: 16,
                  marginBottom: 12,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  transition:
                    "box-shadow 160ms ease, transform 160ms ease, border-color 160ms ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(0,0,0,0.06)";
                  e.currentTarget.style.transform = "translateY(-1px)";
                  e.currentTarget.style.borderColor = "#d1d5db";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "#e5e7eb";
                }}
              >
                <div>
                  <h2 style={{ fontSize: "15px", fontWeight: 500 }}>
                    {product.name}
                  </h2>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#6b7280",
                      marginTop: 4,
                    }}
                  >
                    {product.category} · Information provided by{" "}
                    {product.producer}
                  </p>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9ca3af",
                      marginTop: 2,
                    }}
                  >
                    Last updated on {product.updatedAt}
                  </p>
                </div>

                <StatusBadge status={product.status} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
