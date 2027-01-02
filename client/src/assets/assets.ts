import type { ProductReview } from "../types";
import {
  ClockIcon,
  LeafIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "lucide-react";
import { SiFacebook, SiInstagram, SiX } from "@icons-pack/react-simple-icons";
import trackingTruck from "./images/icons/tracking-truck.svg";
import trackingDestination from "./images/icons/tracking-destination.svg";
import householdCleaning from "./images/categories/household-cleaning.webp";
import categoryPhotoOverview from "./images/reference/category-photo-overview.webp";
import homepageHero from "./images/hero/homepage-hero.webp";
import homepageHeroMobile from "./images/hero/homepage-hero-mobile.webp";
import homepageHeroAlternative from "./images/hero/homepage-hero-alternative.webp";
import weeklyEssentials from "./images/promotions/weekly-essentials.webp";
import newArrivals from "./images/promotions/new-arrivals.webp";
import marketplaceDelivery from "./images/lifestyle/marketplace-delivery.webp";
import deliveryTrack from "./images/promotions/deliveryTruck.webp";
import electronicsCategory from "./images/categories/electronics.webp";
import fashionCategory from "./images/categories/fashion.webp";
import homeAndLivingCategory from "./images/categories/home-and-living.webp";
import beautyAndHealthCategory from "./images/categories/beauty-and-health.webp";
import sportsAndOutdoorsCategory from "./images/categories/sports-and-outdoors.webp";
import toysAndHobbiesCategory from "./images/categories/toys-and-hobbies.webp";
import booksAndStationeryCategory from "./images/categories/books-and-stationery.webp";
import foodAndDrinkCategory from "./images/categories/food-and-drink.webp";
import silverWirelessHeadphones from "./images/products/silver-wireless-headphones.webp";
import canvasEverydayTote from "./images/products/canvas-everyday-tote.webp";
import speckledCeramicMug from "./images/products/speckled-ceramic-mug.webp";
import botanicalFaceOil from "./images/products/botanical-face-oil.webp";
import insulatedWaterBottle from "./images/products/insulated-water-bottle.webp";
import woodenBuildingBlocks from "./images/products/wooden-building-blocks.webp";
import linenHardcoverNotebook from "./images/products/linen-hardcover-notebook.webp";
import extraVirginOliveOil from "./images/products/extra-virgin-olive-oil.webp";

export const assets = {
  hero_bg: homepageHero,
  hero_mobile: homepageHeroMobile,
  hero_alternative: homepageHeroAlternative,
  weekly_essentials_promo: weeklyEssentials,
  new_arrivals_promo: newArrivals,
  delivery: marketplaceDelivery,
  delivery_truck: deliveryTrack,
  household_cleaning: householdCleaning,
  fresh_grocery_promo: weeklyEssentials,
  category_photo_overview: categoryPhotoOverview,
} as const;

export const imageAlt = {
  hero_bg: "A cobalt bag, silver headphones, a coral mug and everyday goods",
  hero_mobile: "Canvas bag and everyday goods arranged under soft daylight",
  hero_alternative: "Everyday goods arranged on colorful display stands",
  weekly_essentials_promo: "Pantry staples, towels and a ceramic mug",
  new_arrivals_promo: "Headphones, a cross-body bag and stationery",
  delivery: "Courier handing a cardboard parcel to a customer",
  delivery_truck: "Courier handing a cardboard parcel to a customer",
  household_cleaning: "Cleaning bottles, a yellow sponge and a folded cloth",
  fresh_grocery_promo: "Pantry staples, towels and a ceramic mug",
  category_photo_overview:
    "Overview of the eight Marketly shopping departments",
} as const;

export const heroSectionData = {
  title: "Shop from independent businesses",
  description:
    "Discover everyday essentials and new finds from independent sellers.",
  hero_image: assets.hero_bg,
  mobileImage: assets.hero_mobile,
  alt: imageAlt.hero_bg,
  hero_features: [
    {
      icon: TruckIcon,
      title: "Seller Shipping",
      desc: "Compare delivery options at checkout",
    },
    {
      icon: LeafIcon,
      title: "Independent Sellers",
      desc: "Shop from independent businesses",
    },
    {
      icon: ClockIcon,
      title: "Order Updates",
      desc: "Follow your order from your account",
    },
    {
      icon: ShieldCheckIcon,
      title: "Secure Checkout",
      desc: "Pay through our checkout partner",
    },
  ],
} as const;

export const categoriesData = [
  {
    slug: "electronics",
    name: "Electronics",
    image: electronicsCategory,
    alt: "Silver headphones and a compact wireless speaker",
  },
  {
    slug: "fashion",
    name: "Fashion",
    image: fashionCategory,
    alt: "Canvas tote, scarf and folded cotton shirt",
  },
  {
    slug: "home-and-living",
    name: "Home & Living",
    image: homeAndLivingCategory,
    alt: "Ceramic mug, linen napkin and a small vase",
  },
  {
    slug: "beauty-and-health",
    name: "Beauty & Health",
    image: beautyAndHealthCategory,
    alt: "Glass dropper bottle, cream jar and soap",
  },
  {
    slug: "sports-and-outdoors",
    name: "Sports & Outdoors",
    image: sportsAndOutdoorsCategory,
    alt: "Insulated water bottle, rolled mat and towel",
  },
  {
    slug: "toys-and-hobbies",
    name: "Toys & Hobbies",
    image: toysAndHobbiesCategory,
    alt: "Colorful wooden blocks and a toy car",
  },
  {
    slug: "books-and-stationery",
    name: "Books & Stationery",
    image: booksAndStationeryCategory,
    alt: "Linen notebook, pencil and stacked books",
  },
  {
    slug: "food-and-drink",
    name: "Food & Drink",
    image: foodAndDrinkCategory,
    alt: "Olive oil, oats, figs and coffee beans",
  },
] as const;

export const productImages = {
  "silver-wireless-headphones": {
    src: silverWirelessHeadphones,
    alt: "Silver Wireless Headphones",
  },
  "canvas-everyday-tote": {
    src: canvasEverydayTote,
    alt: "Canvas Everyday Tote",
  },
  "speckled-ceramic-mug": {
    src: speckledCeramicMug,
    alt: "Speckled Ceramic Mug",
  },
  "botanical-face-oil": { src: botanicalFaceOil, alt: "Botanical Face Oil" },
  "insulated-water-bottle": {
    src: insulatedWaterBottle,
    alt: "Insulated Water Bottle",
  },
  "wooden-building-blocks": {
    src: woodenBuildingBlocks,
    alt: "Wooden Building Blocks",
  },
  "linen-hardcover-notebook": {
    src: linenHardcoverNotebook,
    alt: "Linen Hardcover Notebook",
  },
  "extra-virgin-olive-oil": {
    src: extraVirginOliveOil,
    alt: "Extra Virgin Olive Oil",
  },
} as const;

// Frontend demo fixtures. Prices use Singapore cents, matching the project brief.
const productFixtures = [
  {
    id: "demo-silver-wireless-headphones",
    slug: "silver-wireless-headphones",
    title: "Silver Wireless Headphones",
    category: "electronics",
    minPriceCents: 8900,
    currency: "SGD",
    imageUrl: productImages["silver-wireless-headphones"].src,
    imageAlt: productImages["silver-wireless-headphones"].alt,
  },
  {
    id: "demo-canvas-everyday-tote",
    slug: "canvas-everyday-tote",
    title: "Canvas Everyday Tote",
    category: "fashion",
    minPriceCents: 2400,
    currency: "SGD",
    imageUrl: productImages["canvas-everyday-tote"].src,
    imageAlt: productImages["canvas-everyday-tote"].alt,
  },
  {
    id: "demo-speckled-ceramic-mug",
    slug: "speckled-ceramic-mug",
    title: "Speckled Ceramic Mug",
    category: "home-and-living",
    minPriceCents: 1600,
    currency: "SGD",
    imageUrl: productImages["speckled-ceramic-mug"].src,
    imageAlt: productImages["speckled-ceramic-mug"].alt,
  },
  {
    id: "demo-botanical-face-oil",
    slug: "botanical-face-oil",
    title: "Botanical Face Oil",
    category: "beauty-and-health",
    minPriceCents: 2900,
    currency: "SGD",
    imageUrl: productImages["botanical-face-oil"].src,
    imageAlt: productImages["botanical-face-oil"].alt,
  },
  {
    id: "demo-insulated-water-bottle",
    slug: "insulated-water-bottle",
    title: "Insulated Water Bottle",
    category: "sports-and-outdoors",
    minPriceCents: 3200,
    currency: "SGD",
    imageUrl: productImages["insulated-water-bottle"].src,
    imageAlt: productImages["insulated-water-bottle"].alt,
  },
  {
    id: "demo-wooden-building-blocks",
    slug: "wooden-building-blocks",
    title: "Wooden Building Blocks",
    category: "toys-and-hobbies",
    minPriceCents: 2800,
    currency: "SGD",
    imageUrl: productImages["wooden-building-blocks"].src,
    imageAlt: productImages["wooden-building-blocks"].alt,
  },
  {
    id: "demo-linen-hardcover-notebook",
    slug: "linen-hardcover-notebook",
    title: "Linen Hardcover Notebook",
    category: "books-and-stationery",
    minPriceCents: 1450,
    currency: "SGD",
    imageUrl: productImages["linen-hardcover-notebook"].src,
    imageAlt: productImages["linen-hardcover-notebook"].alt,
  },
  {
    id: "demo-extra-virgin-olive-oil",
    slug: "extra-virgin-olive-oil",
    title: "Extra Virgin Olive Oil",
    category: "food-and-drink",
    minPriceCents: 1950,
    currency: "SGD",
    imageUrl: productImages["extra-virgin-olive-oil"].src,
    imageAlt: productImages["extra-virgin-olive-oil"].alt,
  },
] as const;

const productDetails = {
  "silver-wireless-headphones": {
    description: "Over-ear headphones with soft fabric cushions.",
    unit: "1 pair",
    stock: 18,
    originalPriceCents: 9900,
    rating: 4.8,
    reviewCount: 128,
  },
  "canvas-everyday-tote": {
    description: "Canvas carryall with contrast handles.",
    unit: "1 bag",
    stock: 26,
    originalPriceCents: 2800,
    rating: 4.6,
    reviewCount: 94,
  },
  "speckled-ceramic-mug": {
    description: "A warm coral mug with a speckled ceramic glaze.",
    unit: "1 mug",
    stock: 14,
    originalPriceCents: 1800,
    rating: 4.7,
    reviewCount: 76,
  },
  "botanical-face-oil": {
    description: "Face oil in an amber glass dropper bottle.",
    unit: "30 mL",
    stock: 21,
    originalPriceCents: 2900,
    rating: 4.9,
    reviewCount: 63,
  },
  "insulated-water-bottle": {
    description: "Insulated steel bottle with a carry-loop cap.",
    unit: "500 mL",
    stock: 16,
    originalPriceCents: 3600,
    rating: 4.7,
    reviewCount: 112,
  },
  "wooden-building-blocks": {
    description: "A set of colorful geometric stacking blocks.",
    unit: "1 set",
    stock: 12,
    originalPriceCents: 3200,
    rating: 4.8,
    reviewCount: 58,
  },
  "linen-hardcover-notebook": {
    description:
      "Clothbound notebook with an elastic closure and ribbon marker.",
    unit: "1 notebook",
    stock: 30,
    originalPriceCents: 1450,
    rating: 4.6,
    reviewCount: 47,
  },
  "extra-virgin-olive-oil": {
    description: "Extra virgin olive oil in a green glass bottle.",
    unit: "500 mL",
    stock: 17,
    originalPriceCents: 2200,
    rating: 4.9,
    reviewCount: 82,
  },
} as const;

const fixtureDate = "2026-11-27T09:00:00.000Z";

export const dummyProducts = productFixtures.map((product) => {
  const { description, unit, stock, originalPriceCents, rating, reviewCount } =
    productDetails[product.slug];
  return {
    ...product,
    _id: product.id,
    name: product.title,
    description,
    unit,
    stock,
    inStock: stock > 0,
    price: product.minPriceCents / 100,
    originalPrice: originalPriceCents / 100,
    compareAtCents: originalPriceCents,
    image: product.imageUrl,
    discount: Math.round(
      (1 - product.minPriceCents / originalPriceCents) * 100,
    ),
    rating,
    reviewCount,
    isOrganic: false,
    createdAt: fixtureDate,
    updatedAt: fixtureDate,
    __v: 0,
  };
});

export const deliveryPartnerLoginImage = assets.delivery;

export const deliveryInfo = {
  title: "Delivery from independent sellers",
  description:
    "Sellers ship their own orders. Review delivery charges at checkout and check your order details for tracking after dispatch.",
  image: assets.delivery,
  imageAlt: imageAlt.delivery,
  ordersUrl: "/account/orders",
} as const;

export const appPromoBannerData = {
  title: "Find your next everyday favorite",
  description: "Browse new arrivals from independent sellers across Marketly.",
  image: assets.new_arrivals_promo,
  imageAlt: imageAlt.new_arrivals_promo,
  action: { label: "Shop new arrivals", to: "/search?sort=newest" },
} as const;

const brandName = "Marketly";

export const footerData = {
  brand: {
    name: brandName,
    description:
      "An online marketplace for everyday goods from independent businesses.",
    socials: [
      { label: "Facebook", icon: SiFacebook, link: "#" },
      { label: "X", icon: SiX, link: "#" },
      { label: "Instagram", icon: SiInstagram, link: "#" },
    ],
  },
  sections: [
    {
      title: "Shop",
      links: [
        { label: "All Products", to: "/search" },
        { label: "New Arrivals", to: "/search?sort=newest" },
        { label: "Track Orders", to: "/account/orders" },
        { label: "Sell on Marketly", to: "/sell" },
      ],
    },
    {
      title: "Customer Service",
      links: [
        { label: "My Account", to: "/account/profile" },
        { label: "Order History", to: "/account/orders" },
        { label: "Addresses", to: "/account/addresses" },
        { label: "Help Center", to: "/pages/faq", href: "/pages/faq" },
        { label: "Returns", to: "/pages/returns" },
      ],
    },
  ],
  contact: [
    { icon: MapPinIcon, text: "Singapore" },
    { icon: PhoneIcon, text: "+65 XXXX XXXX" },
    { icon: MailIcon, text: "support@example.com" },
  ],
  bottom: {
    copyright: `© 2026 ${brandName}. All rights reserved.`,
    links: [
      { label: "Privacy Policy", href: "/pages/privacy" },
      { label: "Terms of Service", href: "/pages/terms" },
    ],
  },
} as const;

export const statusColors: Record<string, string> = {
  "Pending Payment": "bg-amber-100 text-amber-800",
  Paid: "bg-teal-100 text-teal-800",
  Processing: "bg-indigo-100 text-indigo-800",
  Shipped: "bg-blue-100 text-blue-800",
  Delivered: "bg-green-100 text-green-800",
  Completed: "bg-emerald-100 text-emerald-800",
  Cancelled: "bg-red-100 text-red-800",
  "Refund Requested": "bg-orange-100 text-orange-800",
  Refunded: "bg-slate-100 text-slate-800",
  Placed: "bg-blue-100 text-blue-800",
  Confirmed: "bg-indigo-100 text-indigo-800",
  Assigned: "bg-cyan-100 text-cyan-800",
  Packed: "bg-purple-100 text-purple-800",
  "Out for Delivery": "bg-orange-100 text-orange-800",
};

export const iconsForLeafpad = {
  truck: trackingTruck,
  destination: trackingDestination,
} as const;

export const dummyDeliveryPartnerData = [
  {
    _id: "demo-courier-van",
    name: "City Parcel Demo",
    email: "city-parcel@example.com",
    phone: "+65 XXXX XXXX",
    avatar: "",
    vehicleType: "van",
    isActive: true,
    createdAt: fixtureDate,
    updatedAt: fixtureDate,
    __v: 0,
  },
  {
    _id: "demo-courier-bike",
    name: "Metro Bicycle Demo",
    email: "metro-bike@example.com",
    phone: "+65 XXXX XXXX",
    avatar: "",
    vehicleType: "bike",
    isActive: true,
    createdAt: fixtureDate,
    updatedAt: fixtureDate,
    __v: 0,
  },
] as const;

export const dummyAddressData = [
  {
    _id: "demo-address-home",
    label: "Home",
    address: "10 Example Grove",
    city: "Singapore",
    state: "Singapore",
    zip: "000001",
    country: "SG",
    isDefault: true,
    lat: 1.3,
    lng: 103.85,
  },
  {
    _id: "demo-address-work",
    label: "Work",
    address: "20 Example Walk",
    city: "Singapore",
    state: "Singapore",
    zip: "000002",
    country: "SG",
    isDefault: false,
    lat: 1.29,
    lng: 103.86,
  },
] as const;

export const dummyCartData = dummyProducts
  .slice(0, 3)
  .map((product) => ({ product, quantity: 1 }));

const headphones = dummyProducts.find(
  ({ slug }) => slug === "silver-wireless-headphones",
);
const tote = dummyProducts.find(({ slug }) => slug === "canvas-everyday-tote");
if (!headphones || !tote) {
  throw new Error("The demo orders require the headphones and tote products.");
}

const orderFixtures = [
  {
    id: "demo-order-1001",
    orderNumber: "MKT-DEMO-1001",
    address: dummyAddressData[0],
    courier: dummyDeliveryPartnerData[0],
    product: headphones,
    quantity: 1,
    deliveryFeeCents: 450,
    taxCents: 0,
    trackingNumber: "DEMO-SG-1001",
    shippedAt: "2026-11-29T10:00:00.000Z",
    deliveredAt: "2026-11-30T13:20:00.000Z",
  },
  {
    id: "demo-order-1002",
    orderNumber: "MKT-DEMO-1002",
    address: dummyAddressData[1],
    courier: dummyDeliveryPartnerData[1],
    product: tote,
    quantity: 2,
    deliveryFeeCents: 350,
    taxCents: 0,
    trackingNumber: "DEMO-SG-1002",
    shippedAt: "2026-12-01T08:00:00.000Z",
    deliveredAt: null,
  },
] as const;

export const dummyDashboardOrdersData = orderFixtures.map((order) => {
  const { id, orderNumber, product, quantity, deliveryFeeCents, taxCents } =
    order;
  const subtotalCents = product.minPriceCents * quantity;
  const totalCents = subtotalCents + deliveryFeeCents + taxCents;
  const status = order.deliveredAt
  ? "Delivered"
  : "Out for Delivery";
  const statusHistory = [
    {
      _id: `${id}-paid`,
      status: "Paid",
      note: "Demo payment confirmed",
      timestamp: fixtureDate,
    },
    {
      _id: `${id}-shipped`,
      status: "Shipped",
      note: "Seller added tracking",
      timestamp: order.shippedAt,
    },
  ];
  if (order.deliveredAt) {
    statusHistory.push({
      _id: `${id}-delivered`,
      status,
      note: "Courier marked the parcel delivered",
      timestamp: order.deliveredAt,
    });
  }
  return {
    _id: id,
    id,
    orderNumber,
    shippingAddress: order.address,
    liveLocation: {
      lat: order.address.lat,
      lng: order.address.lng,
      updatedAt: order.deliveredAt ?? order.shippedAt,
    },
    user: { _id: "demo-buyer", name: "Demo Buyer", email: "buyer@example.com" },
    items: [
      {
        _id: `${id}-item`,
        product: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        unitPriceCents: product.minPriceCents,
        quantity,
        unit: product.unit,
      },
    ],
    paymentMethod: "card",
    subtotalCents,
    deliveryFeeCents,
    taxCents,
    totalCents,
    subtotal: subtotalCents / 100,
    deliveryFee: deliveryFeeCents / 100,
    tax: taxCents / 100,
    total: totalCents / 100,
    currency: "SGD",
    status,
    statusHistory,
    deliveryPartner: order.courier,
    trackingNumber: order.trackingNumber,
    deliveryOtp: order.deliveredAt ? "" : "482691",
    isPaid: true,
    createdAt: fixtureDate,
    updatedAt: order.deliveredAt ?? order.shippedAt,
    __v: 0,
  };
});

export const dummyAdminDashboardData = {
  totalOrders: dummyDashboardOrdersData.length,
  totalUsers: 1,
  totalProducts: dummyProducts.length,
  outOfStock: dummyProducts.filter(({ inStock }) => !inStock).length,
  totalPartners: dummyDeliveryPartnerData.length,
  recentOrders: [...dummyDashboardOrdersData].sort((first, second) =>
    second.updatedAt.localeCompare(first.updatedAt),
  ),
} as const;

const highlights: Record<string, string> = {
  "silver-wireless-headphones":
    "The cushions stay comfortable through a whole afternoon of calls.",
  "canvas-everyday-tote":
    "It fits my laptop and lunch, and the handles sit comfortably on my shoulder.",
  "speckled-ceramic-mug":
    "The glaze is lovely. This is the mug I reach for every morning.",
  "botanical-face-oil":
    "The dropper makes it easy to use just a little at a time.",
  "insulated-water-bottle":
    "My water was still cold at the end of a long hike.",
  "wooden-building-blocks":
    "The pieces feel smooth and the colours are just as bright as pictured.",
  "linen-hardcover-notebook":
    "The cover feels sturdy and the ribbon keeps my place between meetings.",
  "extra-virgin-olive-oil":
    "A lovely peppery finish. I especially like it on fresh tomatoes.",
};

export function getDummyReviews(id: string): ProductReview[] {
  const product = dummyProducts.find((item) => item._id === id);
  if (!product) return [];

  return [
    {
      name: "Sneha T.",
      date: "2026-04-09",
      rating: 4,
      helpful: 11,
      comment:
        "Good quality overall. The box arrived a little dented, but everything inside was fine.",
    },
    {
      name: "Rahul M.",
      date: "2026-04-05",
      rating: 5,
      helpful: 15,
      comment: highlights[product.slug],
    },
    {
      name: "Karan P.",
      date: "2026-03-29",
      rating: 5,
      helpful: 17,
      comment:
        "Good value for the price. Packaging was neat and delivery was on time.",
    },
    {
      name: "Sneha T.",
      date: "2026-03-22",
      rating: 4,
      helpful: 11,
      comment: "Exactly as described. I wish there were more size options.",
    },
    {
      name: "Ananya S.",
      date: "2026-03-08",
      rating: 5,
      helpful: 6,
      comment:
        "Bought this as a gift and it was a hit. I am ordering another for myself.",
    },
  ];
}
