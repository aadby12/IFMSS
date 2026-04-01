export type CartLine = {
  slug: string;
  name: string;
  priceGHS: number;
  priceLabel: string;
  quantity: number;
  imageUrl?: string | null;
};
