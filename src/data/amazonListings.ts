import type { Listing, Market } from "./amazonProducts";

// Written by scripts/amazon-catalog.cjs from catalog/amazon-products.csv. Edit the sheet instead.
export const published: Readonly<Record<string, Partial<Record<Market, Listing>>>> = {
  "wood-planter": {
    "US": {
      "siteStripeUrl": "https://www.amazon.com/dp/B0GF1YB9NP?tag=saju2027-20",
      "imageUrl": "REPLACE_WITH_LICENSED_IMAGE_URL",
      "status": "verified"
    }
  },
  "wood-stand": {
    "US": {
      "siteStripeUrl": "https://www.amazon.com/dp/B0BD4B6V1V?tag=saju2027-20",
      "imageUrl": "REPLACE_WITH_LICENSED_IMAGE_URL",
      "status": "verified"
    }
  },
  "metal-pen": {
    "US": {
      "siteStripeUrl": "https://www.amazon.com/dp/B001HT85PA?tag=saju2027-20",
      "imageUrl": "REPLACE_WITH_LICENSED_IMAGE_URL",
      "status": "verified"
    }
  },
  "metal-bookmark": {
    "US": {
      "siteStripeUrl": "https://www.amazon.com/dp/B0FNRYNTK7?tag=saju2027-20",
      "imageUrl": "REPLACE_WITH_LICENSED_IMAGE_URL",
      "status": "verified"
    }
  },
  "water-bottle": {
    "US": {
      "siteStripeUrl": "https://www.amazon.com/dp/B0C651L1XZ?tag=saju2027-20",
      "imageUrl": "REPLACE_WITH_LICENSED_IMAGE_URL",
      "status": "verified"
    }
  },
  "fire-lamp": {
    "US": {
      "siteStripeUrl": "https://www.amazon.com/dp/B0HFP6JY9Y?tag=saju2027-20",
      "imageUrl": "REPLACE_WITH_LICENSED_IMAGE_URL",
      "status": "verified"
    }
  },
  "fire-sun": {
    "US": {
      "siteStripeUrl": "https://www.amazon.com/dp/B0FPF7CRG1?tag=saju2027-20",
      "imageUrl": "REPLACE_WITH_LICENSED_IMAGE_URL",
      "status": "verified"
    }
  },
  "gift-zodiac": {
    "US": {
      "siteStripeUrl": "https://www.amazon.com/dp/B0HCNFHNH4?tag=saju2027-20",
      "imageUrl": "REPLACE_WITH_LICENSED_IMAGE_URL",
      "status": "verified"
    }
  },
  "gift-notes": {
    "US": {
      "siteStripeUrl": "https://www.amazon.com/dp/B0034KDEMO?tag=saju2027-20",
      "imageUrl": "REPLACE_WITH_LICENSED_IMAGE_URL",
      "status": "verified"
    }
  }
};
