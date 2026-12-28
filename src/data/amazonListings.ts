import type { Listing, Market } from "./amazonProducts";

// Written by scripts/amazon-catalog.cjs from catalog/amazon-products.csv. Edit the sheet instead.
export const published: Readonly<Record<string, Partial<Record<Market, Listing>>>> = {};
