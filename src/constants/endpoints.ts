export const baseURL =
  import.meta.env.VITE_APP_BASE_URL === "http://127.0.0.1:8000"
    ? "http://127.0.0.1:8000/portal/v1"
    : "http://130.94.23.69:8800/portal/v1";

export const imageBaseURL =
  import.meta.env.VITE_APP_BASE_URL === "http://127.0.0.1:8000"
    ? "http://127.0.0.1:8000/storage/"
    : "http://130.94.23.69:8800/storage/";

export const endpoints = {
  authLogin: "auth/login",
  authLogout: "auth/logout",
  authRegister: "auth/register",
  adminAuthLogin: "/auth/login",
  authVerifyEmail: "/auth/verify-email",
  authResendVerifyEmail: "/auth/resend-verification-email",
  authRefreshToken: "Auth/refresh-token",

  authEventPublish: "auth/event-publish",
  authEventPublishTransaction: "auth/event-publish/transaction",

  admin: "admin",
  adminCreate: "admin/create",
  /** Dashboard resource: GET/POST same path */
  user: "users",
  customer: "Customer",
  promotion: "Promotion",
  review: "Review",
  scheduleBooking: "scheduleBooking",
  country: "Country",
  city: "City",
  state: "State",
  merchant: "Merchant",
  driver: "Driver",
  vehicle: "Vehicle",
  vehicleType: "VehicleType",
  wallet: "Wallet",
  order: "Order",
  topupTransaction: "TopUpTransaction",
  reason: "Reason",
  paymentChannel: "PaymentChannel",
  sms: "Sms",
  simulation: "Simulation",
  sos: "Sos",
  travelRate: "TravelRate",
  kiloAmount: "KiloAmount",
  login: "auth/login",
  image: imageBaseURL,
  status: "status",
  refreshToken: "refresh-token",
  extraDemand: "ExtraDemand",
};
