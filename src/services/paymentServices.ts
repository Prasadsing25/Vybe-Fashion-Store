
import { apiRequest } from './api';

export interface ShippingAddress {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface PaymentOrderResponse {
  message: string;
  orderId: string;
  razorpayOrderId: string;
  amount: number;
  currency: string;
  keyId: string;
}

export interface StoreOrder {
  _id: string;
  items: {
    productId: string;
    name: string;
    brand: string;
    image: string;
    price: number;
    quantity: number;
    lineTotal: number;
  }[];
  shippingAddress: ShippingAddress;
  subtotal: number;
  shippingFee: number;
  total: number;
  currency: string;
  status: 'PENDING' | 'PAID' | 'FAILED';
  paymentStatus: 'PENDING' | 'CAPTURED' | 'FAILED';
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  paymentMethod: string;
  createdAt: string;
}

export async function createPaymentOrder(
  token: string,
  items: { productId: string; quantity: number }[],
  shippingAddress: ShippingAddress
) {
  return apiRequest<PaymentOrderResponse>(
    '/payments/create-order',
    {
      method: 'POST',
      body: JSON.stringify({ items, shippingAddress })
    },
    token
  );
}

export async function verifyPayment(
  token: string,
  details: {
    orderId: string;
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  }
) {
  return apiRequest<{ message: string; order: StoreOrder }>(
    '/payments/verify',
    {
      method: 'POST',
      body: JSON.stringify(details)
    },
    token
  );
}

export async function getMyOrders(token: string) {
  return apiRequest<{ orders: StoreOrder[] }>(
    '/payments/my-orders',
    { method: 'GET' },
    token
  );
}

export async function getOrderById(
  token: string,
  orderId: string
) {
  return apiRequest<{ order: StoreOrder }>(
    `/payments/${encodeURIComponent(orderId)}`,
    { method: 'GET' },
    token
  );
}
