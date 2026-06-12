import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const categories = [
  {
    name: "Toilets",
    slug: "toilets",
    description:
      "Water-efficient, elegant toilet solutions for residential and commercial bathrooms.",
    imageUrl:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
    sortOrder: 1,
  },
  {
    name: "Basins",
    slug: "basins",
    description:
      "Stylish wash basins and vanity sinks crafted for modern bathroom aesthetics.",
    imageUrl:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&q=80",
    sortOrder: 2,
  },
  {
    name: "Faucets",
    slug: "faucets",
    description:
      "Premium faucets combining precision engineering with contemporary design.",
    imageUrl:
      "https://images.unsplash.com/photo-1585412727319-030a2b4a51bd?w=800&q=80",
    sortOrder: 3,
  },
  {
    name: "Showers",
    slug: "showers",
    description:
      "Luxurious shower systems and panels for spa-like bathing experiences.",
    imageUrl:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    sortOrder: 4,
  },
  {
    name: "Bathtubs",
    slug: "bathtubs",
    description:
      "Freestanding and built-in bathtubs designed for comfort and elegance.",
    imageUrl:
      "https://images.unsplash.com/photo-1564540586988-78a859816c84?w=800&q=80",
    sortOrder: 5,
  },
  {
    name: "Accessories",
    slug: "accessories",
    description:
      "Complete your bathroom with premium accessories, holders, and fittings.",
    imageUrl:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&q=80",
    sortOrder: 6,
  },
];

const products = [
  {
    name: "AquaFlow One-Piece Toilet",
    slug: "aquaflow-one-piece-toilet",
    shortDescription: "Sleek one-piece toilet with dual-flush water saving technology.",
    description:
      "The AquaFlow One-Piece Toilet combines minimalist design with advanced dual-flush technology. Engineered for quiet operation and easy cleaning, it is ideal for modern homes and hospitality projects.",
    categorySlug: "toilets",
    sku: "SW-TOI-001",
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&q=80",
      "https://images.unsplash.com/photo-1564540586988-78a859816c84?w=1200&q=80",
    ],
    specifications: {
      "Flush Type": "Dual Flush (3L / 6L)",
      Material: "Vitreous China",
      "Trap Way": "Fully Glazed S-Trap",
      Dimensions: "680 x 380 x 780 mm",
      Certification: "WaterSense Certified",
    },
    features: [
      "Soft-close seat included",
      "Rimless flushing design",
      "Anti-bacterial glaze",
      "10-year warranty",
    ],
  },
  {
    name: "CrystalBasin Wall-Mount Basin",
    slug: "crystalbasin-wall-mount-basin",
    shortDescription: "Space-saving wall-mounted basin with clean geometric lines.",
    description:
      "CrystalBasin delivers a refined wall-mount solution for compact bathrooms. Its seamless edges and premium ceramic finish elevate any vanity installation.",
    categorySlug: "basins",
    sku: "SW-BAS-002",
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1200&q=80",
    ],
    specifications: {
      Material: "Fine Ceramic",
      Finish: "Gloss White",
      Dimensions: "500 x 420 x 150 mm",
      "Overflow": "Yes",
      Mounting: "Wall-Mounted",
    },
    features: [
      "Scratch-resistant surface",
      "Easy-clean nano coating",
      "Concealed fixing system",
      "5-year warranty",
    ],
  },
  {
    name: "PureStream Chrome Faucet",
    slug: "purestream-chrome-faucet",
    shortDescription: "Single-lever basin mixer with aerated water flow.",
    description:
      "PureStream offers precise temperature control and a smooth lever action. Built with solid brass internals and a mirror chrome finish for lasting performance.",
    categorySlug: "faucets",
    sku: "SW-FAU-003",
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1585412727319-030a2b4a51bd?w=1200&q=80",
    ],
    specifications: {
      Material: "Solid Brass",
      Finish: "Chrome PVD",
      "Flow Rate": "5 L/min",
      Cartridge: "Ceramic Disc",
      Connection: "G1/2",
    },
    features: [
      "Lead-free brass body",
      "Anti-drip ceramic cartridge",
      "Aerator for water saving",
      "7-year warranty",
    ],
  },
  {
    name: "RainLux Shower Panel",
    slug: "rainlux-shower-panel",
    shortDescription: "Multi-function shower panel with rainfall and body jets.",
    description:
      "RainLux transforms daily showers into a spa experience. Features rainfall head, hand shower, and thermostatic mixing for consistent comfort.",
    categorySlug: "showers",
    sku: "SW-SHO-004",
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
    ],
    specifications: {
      Material: "Stainless Steel + ABS",
      Finish: "Brushed Nickel",
      Functions: "Rainfall, Hand Shower, Body Jets",
      "Temperature Control": "Thermostatic",
      Height: "2000 mm",
    },
    features: [
      "Anti-scald thermostatic valve",
      "Easy-clean silicone nozzles",
      "Concealed pipe installation",
      "5-year warranty",
    ],
  },
  {
    name: "Serene Oval Freestanding Tub",
    slug: "serene-oval-freestanding-tub",
    shortDescription: "Elegant freestanding bathtub with ergonomic interior curves.",
    description:
      "Serene Oval is designed for relaxation with deep soaking capacity and a smooth acrylic surface. A statement piece for luxury bathroom projects.",
    categorySlug: "bathtubs",
    sku: "SW-BAT-005",
    isFeatured: false,
    images: [
      "https://images.unsplash.com/photo-1564540586988-78a859816c84?w=1200&q=80",
    ],
    specifications: {
      Material: "Acrylic with Fiberglass",
      Finish: "Gloss White",
      Capacity: "280 Liters",
      Dimensions: "1700 x 800 x 580 mm",
      Drain: "Center Bottom",
    },
    features: [
      "Ergonomic backrest slope",
      "Heat-retaining acrylic",
      "Slip-resistant base",
      "10-year structural warranty",
    ],
  },
  {
    name: "ModuRack Towel Rack Set",
    slug: "modurack-towel-rack-set",
    shortDescription: "Stainless steel bathroom accessory set with modern finish.",
    description:
      "ModuRack includes towel bar, ring, and toilet paper holder. Corrosion-resistant stainless steel suitable for humid bathroom environments.",
    categorySlug: "accessories",
    sku: "SW-ACC-006",
    isFeatured: false,
    images: [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1200&q=80",
    ],
    specifications: {
      Material: "304 Stainless Steel",
      Finish: "Brushed Nickel",
      "Set Includes": "Towel Bar, Ring, Paper Holder",
      Mounting: "Concealed Screw",
    },
    features: [
      "Rust-proof construction",
      "Hidden mounting hardware",
      "Easy wall installation",
      "3-year warranty",
    ],
  },
  {
    name: "EcoFlush Wall-Hung Toilet",
    slug: "ecoflush-wall-hung-toilet",
    shortDescription: "Space-saving wall-hung toilet with concealed cistern compatibility.",
    description:
      "EcoFlush maximizes floor space with a wall-hung design and rimless bowl. Compatible with standard concealed frames for clean, modern installations.",
    categorySlug: "toilets",
    sku: "SW-TOI-007",
    isFeatured: true,
    images: [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&q=80",
    ],
    specifications: {
      "Flush Type": "Dual Flush",
      Material: "Vitreous China",
      Mounting: "Wall-Hung",
      "Weight Capacity": "400 kg",
      Dimensions: "540 x 360 x 350 mm",
    },
    features: [
      "Rimless hygiene design",
      "Quick-release seat",
      "Quiet flush mechanism",
      "10-year warranty",
    ],
  },
  {
    name: "Vertex Countertop Basin",
    slug: "vertex-countertop-basin",
    shortDescription: "Square countertop basin with bold architectural form.",
    description:
      "Vertex brings a contemporary square profile to vanity tops. Its generous bowl depth and premium glaze make it perfect for designer bathrooms.",
    categorySlug: "basins",
    sku: "SW-BAS-008",
    isFeatured: false,
    images: [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1200&q=80",
    ],
    specifications: {
      Material: "Fine Ceramic",
      Finish: "Matte White",
      Dimensions: "460 x 460 x 140 mm",
      "Tap Hole": "No Tap Hole",
      Installation: "Countertop",
    },
    features: [
      "Statement square design",
      "Stain-resistant glaze",
      "No overflow for clean look",
      "5-year warranty",
    ],
  },
];

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@sagulware.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.inquiry.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.admin.deleteMany();

  await prisma.admin.create({
    data: { email: adminEmail, passwordHash },
  });

  for (const category of categories) {
    await prisma.category.create({ data: category });
  }

  const categoryMap = Object.fromEntries(
    (await prisma.category.findMany()).map((c) => [c.slug, c.id])
  );

  for (const product of products) {
    const { categorySlug, images, specifications, features, ...rest } = product;
    await prisma.product.create({
      data: {
        ...rest,
        categoryId: categoryMap[categorySlug],
        images: JSON.stringify(images),
        specifications: JSON.stringify(specifications),
        features: JSON.stringify(features),
      },
    });
  }

  console.log("Database seeded successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
