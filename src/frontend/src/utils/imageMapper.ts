export type ProductCategory =
  | "Smartphone"
  | "Smartwatch"
  | "Laptop"
  | "Accessory";

// All newly generated + legacy images mapped to the 4 backend categories
const categoryImages: Record<ProductCategory, string[]> = {
  Smartphone: [
    "/assets/generated/smartphone1.dim_600x600.jpg",
    "/assets/generated/smartphone2.dim_600x600.jpg",
    "/assets/generated/smartphone3.dim_600x600.jpg",
    "/assets/generated/tablet1.dim_600x600.jpg",
    "/assets/generated/tablet2.dim_600x600.jpg",
    "/assets/generated/tablet3.dim_600x600.jpg",
    "/assets/generated/smart-glasses1.dim_600x600.jpg",
    "/assets/generated/smart-glasses2.dim_600x600.jpg",
  ],
  Smartwatch: [
    "/assets/generated/smartwatch1.dim_600x600.jpg",
    "/assets/generated/smartwatch2.dim_600x600.jpg",
    "/assets/generated/smartwatch3.dim_600x600.jpg",
    "/assets/generated/fitness-band1.dim_600x600.jpg",
    "/assets/generated/fitness-band2.dim_600x600.jpg",
    "/assets/generated/fitness-band3.dim_600x600.jpg",
  ],
  Laptop: [
    "/assets/generated/laptop1.dim_600x600.jpg",
    "/assets/generated/laptop2.dim_600x600.jpg",
    "/assets/generated/laptop3.dim_600x600.jpg",
    "/assets/generated/keyboard1.dim_600x600.jpg",
    "/assets/generated/keyboard2.dim_600x600.jpg",
    "/assets/generated/mouse1.dim_600x600.jpg",
    "/assets/generated/mouse2.dim_600x600.jpg",
    "/assets/generated/mouse3.dim_600x600.jpg",
    "/assets/generated/ext-hdd1.dim_600x600.jpg",
    "/assets/generated/ext-hdd2.dim_600x600.jpg",
    "/assets/generated/ext-ssd1.dim_600x600.jpg",
    "/assets/generated/usb-drive1.dim_600x600.jpg",
    "/assets/generated/usb-drive2.dim_600x600.jpg",
  ],
  Accessory: [
    "/assets/generated/earbuds1.dim_600x600.jpg",
    "/assets/generated/earbuds2.dim_600x600.jpg",
    "/assets/generated/earbuds3.dim_600x600.jpg",
    "/assets/generated/headphones1.dim_600x600.jpg",
    "/assets/generated/headphones2.dim_600x600.jpg",
    "/assets/generated/headphones3.dim_600x600.jpg",
    "/assets/generated/headset1.dim_600x600.jpg",
    "/assets/generated/headset2.dim_600x600.jpg",
    "/assets/generated/bt-speaker1.dim_600x600.jpg",
    "/assets/generated/bt-speaker2.dim_600x600.jpg",
    "/assets/generated/bt-speaker3.dim_600x600.jpg",
  ],
};

export function getProductImage(
  category: ProductCategory,
  index: number,
): string {
  const images = categoryImages[category] || categoryImages.Accessory;
  return images[index % images.length];
}

export function getProductImageById(
  id: bigint,
  category: ProductCategory | string,
): string {
  const cat =
    (category as ProductCategory) in categoryImages
      ? (category as ProductCategory)
      : "Accessory";
  const images = categoryImages[cat as ProductCategory];
  const idx = Number(id) % images.length;
  return images[idx];
}
