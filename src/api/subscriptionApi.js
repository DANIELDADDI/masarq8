
import axiosInstance from "./axiosInstance.js";
// Get all active subscription plans
export const getSubscriptionPlans = async () => {
      const response = await axiosInstance.get("/subscription/plans");
      return response.data.data; // assuming backend returns { data: [...] }
};



// Public / User endpoints
export const getPlans = () => axiosInstance.get("/subscriptions/plans");
export const getMySubscription = () => axiosInstance.get("/subscriptions/my-subscription");
export const subscribe = (data) => axiosInstance.post("/subscriptions/subscribe", data);
export const upgradePlan = (data) => axiosInstance.put("/subscriptions/upgrade", data);
export const downgradePlan = (data) => axiosInstance.put("/subscriptions/downgrade", data);
export const cancelSubscription = () => axiosInstance.delete("/subscriptions/cancel");
export const renewSubscription = (data) => axiosInstance.post("/subscriptions/renew", data);
export const checkPostingLimit = () => axiosInstance.get("/subscriptions/limits/posting");
export const checkFeaturedLimit = () => axiosInstance.get("/subscriptions/limits/featured");
export const getTransactions = () => axiosInstance.get("/subscriptions/transactions");
export const getUsageHistory = () => axiosInstance.get("/subscriptions/usage/history");

// Admin endpoints
export const getAllSubscriptions = () => axiosInstance.get("/admin/subscriptions/all");
export const getSubscriptionStats = () => axiosInstance.get("/admin/stats/subscriptions");
export const getRevenueStats = () => axiosInstance.get("/admin/stats/revenue");
