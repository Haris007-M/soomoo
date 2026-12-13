import { BRAND } from "./brand";

// All prices are whole PKR rupees. Grouped by hand (not toLocaleString) so the server and the
// browser always print the same text and hydration never mismatches.
export const formatPrice = (n: number) => `${BRAND.store.currency} ${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

export const FREE_SHIPPING_OVER = BRAND.store.freeShippingOver;
export const SHIPPING_FEE = BRAND.store.shippingFee;

// Shipping for a subtotal: free over the limit, otherwise the flat fee.
export const shippingFor = (subtotal: number) => (subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE);
