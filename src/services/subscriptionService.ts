import api from "./api";

export type SubscriptionSchedule = "DAILY" | "WEEKLY" | "CUSTOM";
export type SubscriptionStatus = "ACTIVE" | "PAUSED" | "CANCELLED";

export interface CreateSubscriptionRequest {
  productId: number;
  addressId: number;
  quantity: number;
  scheduleType: SubscriptionSchedule;
  daysOfWeek: string[];
  startDate: string;
  endDate?: string;
}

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

export const createSubscription = async (
  data: CreateSubscriptionRequest
): Promise<Subscription> => {
  const response = await api.post<Subscription>("/subscriptions", data);
  return response.data;
};

export const getMySubscriptions = async (): Promise<Subscription[]> => {
  const response = await api.get<Subscription[]>(
    "/subscriptions/my-subscriptions"
  );
  return response.data;
};

export const pauseSubscription = async (id: number): Promise<void> => {
  await api.patch(`/subscriptions/${id}/pause`);
};

export const resumeSubscription = async (id: number): Promise<void> => {
  await api.patch(`/subscriptions/${id}/resume`);
};

export const cancelSubscription = async (id: number): Promise<void> => {
  await api.patch(`/subscriptions/${id}/cancel`);
};