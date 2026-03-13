// Brand data for the TECH NOVA brands directory
export interface Brand {
  name: string;
  url: string;
  icon: string; // lucide icon name key
  description: string;
  category: string;
  color: string; // accent color class
}

export const brands: Brand[] = [
  {
    name: "Dell",
    url: "https://www.dell.com",
    icon: "Monitor",
    description:
      "Leading manufacturer of laptops, desktops, and enterprise IT solutions.",
    category: "Computers",
    color: "blue",
  },
  {
    name: "Samsung",
    url: "https://www.samsung.com",
    icon: "Smartphone",
    description:
      "Global electronics giant known for smartphones, displays, and home appliances.",
    category: "Consumer Electronics",
    color: "sky",
  },
  {
    name: "Apple",
    url: "https://www.apple.com",
    icon: "Apple",
    description:
      "Iconic brand behind iPhone, Mac, iPad, and a seamless digital ecosystem.",
    category: "Consumer Electronics",
    color: "slate",
  },
  {
    name: "HP",
    url: "https://www.hp.com",
    icon: "Printer",
    description:
      "Trusted brand for laptops, printers, and business computing solutions.",
    category: "Computers",
    color: "blue",
  },
  {
    name: "Lenovo",
    url: "https://www.lenovo.com",
    icon: "Laptop",
    description:
      "World's largest PC vendor, known for ThinkPad, IdeaPad, and Legion gaming.",
    category: "Computers",
    color: "indigo",
  },
  {
    name: "Sony",
    url: "https://www.sony.com",
    icon: "Headphones",
    description:
      "Premium audio, cameras, PlayStation gaming, and entertainment electronics.",
    category: "Audio & Gaming",
    color: "violet",
  },
  {
    name: "LG",
    url: "https://www.lg.com",
    icon: "Tv",
    description:
      "Innovative OLED displays, home appliances, and consumer electronics.",
    category: "Consumer Electronics",
    color: "red",
  },
  {
    name: "Asus",
    url: "https://www.asus.com",
    icon: "Cpu",
    description:
      "High-performance ROG gaming laptops, motherboards, and graphics cards.",
    category: "Computers",
    color: "blue",
  },
  {
    name: "Microsoft",
    url: "https://www.microsoft.com",
    icon: "Grid3X3",
    description:
      "Surface devices, Xbox gaming, Windows OS, and enterprise cloud software.",
    category: "Software & Devices",
    color: "sky",
  },
  {
    name: "Google",
    url: "https://store.google.com",
    icon: "Globe",
    description:
      "Pixel phones, Nest smart home devices, and leading search & cloud services.",
    category: "Software & Devices",
    color: "green",
  },
  {
    name: "Xiaomi",
    url: "https://www.mi.com",
    icon: "Zap",
    description:
      "Value-driven smartphones, smart home ecosystem, and wearable technology.",
    category: "Consumer Electronics",
    color: "orange",
  },
  {
    name: "OnePlus",
    url: "https://www.oneplus.com",
    icon: "Layers",
    description:
      "Premium Android smartphones with flagship performance at competitive pricing.",
    category: "Consumer Electronics",
    color: "red",
  },
];
