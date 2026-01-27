import type { CartItem } from "../types/cart";


export const getItemTotal = (item: CartItem) => item.price * item.quantity;

export const getCartSubtotal = (items: CartItem[]) =>
  items.reduce((total, item) => total + getItemTotal(item), 0);

export const getDiscount = (subtotal: number) => subtotal * 0.1;

export const getFinalTotal = (subtotal: number) => subtotal - getDiscount(subtotal);
