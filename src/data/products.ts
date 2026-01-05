export type ProductStatus = "Draft" | "Submitted" | "Published";

export interface ProductVersion {
  version: string;
  date: string;
  status: ProductStatus;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  producer: string;
  status: ProductStatus;
  updatedAt: string;

  disclosure: {
    declaredBy: string;
    declaredOn: string;
    evidenceCount: number;
  };

  versions: ProductVersion[];
}

export const products: Product[] = [
  {
    id: "p1",
    name: "Organic Cotton Fabric",
    category: "Textiles",
    producer: "GreenWeave Industries",
    status: "Published",
    updatedAt: "2025-12-18",
    disclosure: {
      declaredBy: "GreenWeave Industries",
      declaredOn: "2025-12-15",
      evidenceCount: 3,
    },
    versions: [
      { version: "v1.0", date: "2025-11-01", status: "Draft" },
      { version: "v1.1", date: "2025-12-15", status: "Published" },
    ],
  },
  {
    id: "p2",
    name: "Recycled Aluminum Sheet",
    category: "Metals",
    producer: "EcoMetals Ltd",
    status: "Submitted",
    updatedAt: "2025-12-22",
    disclosure: {
      declaredBy: "EcoMetals Ltd",
      declaredOn: "2025-12-20",
      evidenceCount: 1,
    },
    versions: [
      { version: "v1.0", date: "2025-12-05", status: "Draft" },
      { version: "v1.1", date: "2025-12-20", status: "Submitted" },
    ],
  },
  {
    id: "p3",
    name: "Low-VOC Wall Paint",
    category: "Construction Materials",
    producer: "PureCo Paints",
    status: "Draft",
    updatedAt: "2025-12-29",
    disclosure: {
      declaredBy: "PureCo Paints",
      declaredOn: "2025-12-28",
      evidenceCount: 0,
    },
    versions: [
      { version: "v1.0", date: "2025-12-10", status: "Draft" },
      { version: "v1.1", date: "2025-12-28", status: "Draft" },
    ],
  },
];
