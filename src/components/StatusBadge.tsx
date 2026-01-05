import type { ProductStatus } from "../data/products";

interface Props {
  status: ProductStatus;
}

export function StatusBadge({ status }: Props) {
  const colors: Record<ProductStatus, string> = {
    Draft: "#6b7280",
    Submitted: "#b45309",
    Published: "#047857",
  };

  return (
    <span
      style={{
        fontSize: "12px",
        fontWeight: 500,
        color: colors[status],
        border: `1px solid ${colors[status]}`,
        padding: "2px 8px",
        borderRadius: "999px",
        transition:
          "background-color 150ms ease, color 150ms ease, border-color 150ms ease",
      }}
    >
      {status}
    </span>
  );
}
