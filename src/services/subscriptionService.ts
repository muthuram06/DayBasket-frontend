import api from "./api";

// --------------------------------------------------
// SUBSCRIPTION TYPES
// --------------------------------------------------

export type SubscriptionSchedule = "DAILY" | "WEEKLY" | "CUSTOM";

export type SubscriptionStatus =
  | "ACTIVE"
  | "PAUSED"
  | "CANCELLED";

export type SubscriptionDeliveryStatus =
  | "UPCOMING"
  | "SCHEDULED"
  | "GENERATED"
  | "SKIPPED"
  | "FAILED"
  | "CANCELLED";

// --------------------------------------------------
// REQUEST INTERFACES
// --------------------------------------------------

export interface CreateSubscriptionRequest {
  productId: number;
  addressId: number;
  quantity: number;
  scheduleType: SubscriptionSchedule;
  daysOfWeek: string[];
  startDate: string;
  endDate?: string;
}

export interface UpdateSubscriptionRequest {
  quantity: number;
  addressId: number;
  scheduleType: SubscriptionSchedule;
  daysOfWeek: string[];
}

// --------------------------------------------------
// RESPONSE INTERFACES
// --------------------------------------------------

export interface Subscription {
  id: number;
  productId: number;
  productName: string;
  productSku: string;
  quantity: number;
  unit: string;
  scheduleType: SubscriptionSchedule;
  daysOfWeek: string[];
  status: SubscriptionStatus;
  startDate: string;
  endDate: string | null;
  addressId: number;
  deliveryAddress: string;
  createdAt: string;
}

export interface SubscriptionDelivery {
  deliveryId: number | null;
  subscriptionId: number;
  productName: string;
  quantity: number;
  unit: string;
  deliveryDate: string;
  status: SubscriptionDeliveryStatus;
  orderId: number | null;
  failureReason: string | null;
}

// --------------------------------------------------
// CREATE SUBSCRIPTION
// --------------------------------------------------

export const createSubscription = async (
  data: CreateSubscriptionRequest
): Promise<Subscription> => {
  const response = await api.post<Subscription>(
    "/subscriptions",
    data
  );

  return response.data;
};

// --------------------------------------------------
// GET CUSTOMER SUBSCRIPTIONS
// --------------------------------------------------

export const getMySubscriptions = async (): Promise<Subscription[]> => {
  const response = await api.get<Subscription[]>(
    "/subscriptions/my-subscriptions"
  );

  return response.data;
};

// --------------------------------------------------
// UPDATE SUBSCRIPTION
// --------------------------------------------------

export const updateSubscription = async (
  id: number,
  data: UpdateSubscriptionRequest
): Promise<Subscription> => {
  const response = await api.put<Subscription>(
    `/subscriptions/${id}`,
    data
  );

  return response.data;
};

// --------------------------------------------------
// PAUSE SUBSCRIPTION
// --------------------------------------------------

export const pauseSubscription = async (
  id: number
): Promise<Subscription> => {
  const response = await api.patch<Subscription>(
    `/subscriptions/${id}/pause`
  );

  return response.data;
};

// --------------------------------------------------
// RESUME SUBSCRIPTION
// --------------------------------------------------

export const resumeSubscription = async (
  id: number
): Promise<Subscription> => {
  const response = await api.patch<Subscription>(
    `/subscriptions/${id}/resume`
  );

  return response.data;
};

// --------------------------------------------------
// CANCEL SUBSCRIPTION
// --------------------------------------------------

export const cancelSubscription = async (
  id: number
): Promise<Subscription> => {
  const response = await api.patch<Subscription>(
    `/subscriptions/${id}/cancel`
  );

  return response.data;
};

// --------------------------------------------------
// GET UPCOMING DELIVERIES
// --------------------------------------------------

export const getUpcomingDeliveries = async (
  subscriptionId: number
): Promise<SubscriptionDelivery[]> => {
  const response = await api.get<SubscriptionDelivery[]>(
    `/subscriptions/${subscriptionId}/upcoming-deliveries`
  );

  return response.data;
};

// --------------------------------------------------
// GET DELIVERY HISTORY
// --------------------------------------------------

export const getDeliveryHistory = async (
  subscriptionId: number
): Promise<SubscriptionDelivery[]> => {
  const response = await api.get<SubscriptionDelivery[]>(
    `/subscriptions/${subscriptionId}/delivery-history`
  );

  return response.data;
};

// --------------------------------------------------
// SKIP DELIVERY
// --------------------------------------------------

export const skipDelivery = async (
  subscriptionId: number,
  deliveryDate: string
): Promise<SubscriptionDelivery> => {
  const response = await api.patch<SubscriptionDelivery>(
    `/subscriptions/${subscriptionId}/skip-delivery`,
    null,
    {
      params: {
        deliveryDate,
      },
    }
  );

  return response.data;
};