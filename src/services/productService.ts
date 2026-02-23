import type { Product, CartItem } from "../types";

interface FakeStoreProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

export const getProducts = async (
  category: string = "all",
): Promise<Product[]> => {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  try {
    const response = await fetch("https://fakestoreapi.com/products");

    if (!response.ok)
      throw new Error("Could not connect to the product server");

    const data = await response.json();

    const mappedProducts: Product[] = data.map((p: FakeStoreProduct) => ({
      id: p.id.toString(),
      name: p.title,
      price: p.price,
      description: p.description,
      image: p.image,

      category:
        p.category === "electronics"
          ? "electronics"
          : p.category.includes("clothing")
            ? "fashion"
            : "general",
    }));

    const massiveStock = [
      ...mappedProducts,
      ...mappedProducts.map((p) => ({
        ...p,
        id: p.id + "_v2",
        name: `${p.name} - Special Edition`,
      })),
    ];

    if (category === "all") return massiveStock;
    return massiveStock.filter((p) => p.category === category);
  } catch (error) {
    console.error("Error loading products:", error);
    throw error;
  }
};

export const processCheckout = async (
  items: CartItem[],
): Promise<{ success: boolean }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Order processed on mock server:", items);
      resolve({ success: true });
    }, 2000);
  });
};
