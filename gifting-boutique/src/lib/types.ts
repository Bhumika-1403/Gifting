export type ProductCategory =
  | "personalised-diaries"
  | "greeting-cards"
  | "photo-gifts"
  | "handmade-hampers"
  | "hand-painted-jars"
  | "flowers-bouquets"
  | "chocolates"
  | "curated-keepsakes";

export type RelationshipTag =
  | "for-her"
  | "for-him"
  | "best-friend"
  | "partner"
  | "mom"
  | "dad"
  | "everyone-special";

export type OccasionTag =
  | "birthdays"
  | "anniversaries"
  | "valentines-day"
  | "weddings"
  | "friendship"
  | "mothers-day"
  | "fathers-day"
  | "just-because"
  | "festive-celebrations";

export interface ProductVariant {
  id: string;
  label: string;
  priceDeltaInr: number;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  priceInr: number;
  compareAtInr?: number;
  images: string[];
  category: ProductCategory;
  relationships: RelationshipTag[];
  occasions: OccasionTag[];
  isPersonalisable: boolean;
  personalisationHint?: string;
  hamperEligible: boolean;
  hamperCategory?: "chocolates" | "flowers" | "diaries" | "jars" | "cards" | "keepsakes";
  variants: ProductVariant[];
  stock: number;
  isBestseller?: boolean;
  badge?: string;
  createdAt: string;
}

export interface UploadedAsset {
  id: string;
  fileName: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  url: string;
  provider: "local" | "s3" | "cloudinary";
}

export type DiaryType =
  | "birthday"
  | "anniversary"
  | "couple"
  | "best-friend"
  | "travel"
  | "custom-memory";

export type DiaryPersonalisationMode = "cover-only" | "full-memory";

export interface DiaryPersonalisationData {
  diaryType: DiaryType;
  mode: DiaryPersonalisationMode;
  recipientName: string;
  specialDates: string;
  personalMessage: string;
  themePreference: string;
  additionalInstructions: string;
  uploadedPhotos: UploadedAsset[];
}

export interface HamperBoxOption {
  id: string;
  name: string;
  subtitle: string;
  capacityLabel: string;
  maxItems: number;
  basePriceInr: number;
  dimensions: string;
  image: string;
}

export interface HamperPackagingOption {
  id: string;
  name: string;
  description: string;
  priceInr: number;
  swatchHex: string;
}

export interface HamperConfiguration {
  box: HamperBoxOption;
  selectedItems: {
    productId: string;
    slug: string;
    name: string;
    priceInr: number;
    image: string;
    categoryLabel: string;
    quantity: number;
    isPersonalisable?: boolean;
    personalisationNote?: string;
  }[];
  packaging: HamperPackagingOption;
  giftMessage: string;
  recipientName: string;
}

export interface StandardPersonalisationInput {
  recipientName?: string;
  customMessage?: string;
  specialDate?: string;
  uploadedPhotos?: UploadedAsset[];
}

export interface CartItem {
  cartItemId: string;
  type: "standard" | "custom-diary" | "custom-hamper";
  productId: string;
  slug: string;
  name: string;
  image: string;
  unitPriceInr: number;
  quantity: number;
  variantLabel?: string;
  personalisation?: StandardPersonalisationInput;
  diaryConfig?: DiaryPersonalisationData;
  hamperConfig?: HamperConfiguration;
}

export interface CouponDefinition {
  code: string;
  description: string;
  type: "percent" | "flat" | "free-shipping";
  value: number;
  minOrderInr: number;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
  };
  giftMessage?: string;
  items: CartItem[];
  subtotalInr: number;
  discountInr: number;
  couponCode?: string;
  deliveryChargeInr: number;
  totalInr: number;
  paymentProvider: "razorpay";
  paymentStatus: "awaiting_gateway_setup" | "pending_payment" | "paid" | "failed";
  orderStatus: "received" | "in_personalisation" | "crafted" | "dispatched" | "delivered";
  razorpayOrderId?: string;
  createdAt: string;
}

export interface CustomGiftRequestRecord {
  id: string;
  requestNumber: string;
  customerName: string;
  email: string;
  phone: string;
  recipientFor: string;
  occasion: string;
  budgetInr: string;
  giftDescription: string;
  preferredDeliveryDate: string;
  referenceImages: UploadedAsset[];
  status: "new" | "reviewing" | "quoted" | "approved";
  createdAt: string;
}
