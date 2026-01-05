import type { Product } from "../data/products";
import { StatusBadge } from "./StatusBadge";

interface Props {
  product: Product;
  onBack: () => void;
}

export function ProductDetail({ product, onBack }: Props) {
  return (
    <div style={{ maxWidth: 960 }}>
      <button
        onClick={onBack}
        style={{
          marginBottom: 16,
          fontSize: "14px",
          color: "#2563eb",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: 0,
          transition: "color 150ms ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#1e40af")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#2563eb")}
      >
        ← Back to product list
      </button>

      <h2 style={{ fontSize: "20px", fontWeight: 600 }}>{product.name}</h2>

      <p style={{ fontSize: "14px", color: "#6b7280", marginTop: 4 }}>
        {product.category} · Information provided by {product.producer}
      </p>

      <div style={{ marginTop: 12 }}>
        <StatusBadge status={product.status} />
      </div>

      {/* Disclosure Summary */}
      <section style={{ marginTop: 32 }}>
        <h3 style={{ fontSize: "14px", fontWeight: 600 }}>
          Disclosure summary
        </h3>
        <p style={{ fontSize: "13px", marginTop: 8 }}>
          Declared by {product.disclosure.declaredBy}
        </p>
        <p style={{ fontSize: "13px" }}>
          Declared on {product.disclosure.declaredOn}
        </p>
        <p style={{ fontSize: "13px" }}>
          Supporting evidence attached: {product.disclosure.evidenceCount}
        </p>
      </section>

      {/* Disclaimer */}
      <div
        style={{
          marginTop: 24,
          padding: 16,
          border: "1px solid #fbbf24",
          backgroundColor: "#fffbeb",
          fontSize: "13px",
          color: "#92400e",
        }}
      >
        <strong>Important:</strong> This page presents producer-declared
        information; it is not certification or verification.
      </div>

      {/* Version History */}
      <section style={{ marginTop: 32 }}>
        <h3 style={{ fontSize: "14px", fontWeight: 600 }}>
          Version history
        </h3>

        {product.versions.map((v) => (
          <div
            key={v.version}
            style={{
              marginTop: 8,
              padding: 12,
              border: "1px solid #e5e7eb",
              borderRadius: 6,
              display: "flex",
              justifyContent: "space-between",
              transition: "background-color 150ms ease",
            }}
          >
            <div style={{ fontSize: "13px" }}>
              {v.version} · {v.date}
            </div>
            <StatusBadge status={v.status} />
          </div>
        ))}
      </section>
    </div>
  );
}
