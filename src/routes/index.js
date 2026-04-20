import authRoute from "../modules/auth/auth.route.js";
import userRoute from "../modules/user/user.route.js";
import inventoryRoute from "../modules/inventory/inventory.route.js";
import cartRoute from "../modules/cart/cart.route.js";
import orderRoute from "../modules/order/order.route.js";
import notificationRoute from "../modules/notification/notification.route.js";
import homeRoute from "../modules/dashboard/dashboard.route.js";
import bankRoute from "../modules/bank/bank.route.js";
import slotRoute from "../modules/slot/slot.route.js";
import consultationRoute from "../modules/consultation/consultation.route.js";

const initializeRoutes = (app) => {
  const V1_BASE_URL = `/api/v1`;

  //--auth routes--//
  app.use(`${V1_BASE_URL}/auth`, authRoute);

  //--user routes--//
  app.use(`${V1_BASE_URL}/user`, userRoute);

  //--user routes--//
  app.use(`${V1_BASE_URL}/notification`, notificationRoute);

  //--home routes--//
  app.use(`${V1_BASE_URL}/dashboard`, homeRoute);

  //--bank routes--//
  app.use(`${V1_BASE_URL}/bank`, bankRoute);

  //--slot routes--//
  app.use(`${V1_BASE_URL}/slot`, slotRoute);

  //--consultation routes--//
  app.use(`${V1_BASE_URL}/consultation`, consultationRoute);

  //--pharmmacy route -//
  app.use(`${V1_BASE_URL}/inventory`, inventoryRoute);
  app.use(`${V1_BASE_URL}/cart`, cartRoute);
  app.use(`${V1_BASE_URL}/order`, orderRoute);
};

export { initializeRoutes };
