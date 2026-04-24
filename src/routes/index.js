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
import prescriptionRoute from "../modules/prescription/prescription.route.js";
import addressRoute from "../modules/address/address.route.js";
import cmsRoute from "../modules/cms/cms.route.js";
import tripRoute from "../modules/trip/trip.route.js";
import vehicleCategoryRoute from "../modules/vehicle-category/vehicle-category.route.js";
import vehicleSubCategoryRoute from "../modules/vehicle-sub-category/vehicle-sub-category.route.js";
import fareRulesRoute from "../modules/fare-rules/fare-rules.route.js";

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

  //--prescription routes--//
  app.use(`${V1_BASE_URL}/prescription`, prescriptionRoute);

  //--address routes--//
  app.use(`${V1_BASE_URL}/address`, addressRoute);

  //--cms routes--//
  app.use(`${V1_BASE_URL}/cms`, cmsRoute);

  //--trip routes--//
  app.use(`${V1_BASE_URL}/trip`, tripRoute);

  //--pharmmacy route -//
  app.use(`${V1_BASE_URL}/inventory`, inventoryRoute);
  app.use(`${V1_BASE_URL}/cart`, cartRoute);
  app.use(`${V1_BASE_URL}/order`, orderRoute);

  //
  app.use(`${V1_BASE_URL}/vehicle-category`, vehicleCategoryRoute);
  app.use(`${V1_BASE_URL}/vehicle-sub-category`, vehicleSubCategoryRoute);
  app.use(`${V1_BASE_URL}/fare-rules`, fareRulesRoute);
};

export { initializeRoutes };
