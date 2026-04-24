//--user account status--//
const RECORD_STATUS = Object.freeze({
  ACTIVE: 1,
  INACTIVE: 2,
  DELETED: 3,
});
const VALID_RECORD_STATUS = Object.values(RECORD_STATUS);

//--user roles--//
const USER_ROLES = Object.freeze({
  ADMIN: 1,
  CUSTOMER: 2,
  DRIVER: 3,
  PHARMACY: 4,
  DOCTOR: 5,
});
const VALID_USER_ROLES = Object.values(USER_ROLES);

//--valid status--//
const STATUS = {
  TRUE: 1,
  FALSE: 0,
};
const VALID_STATUS = Object.values(STATUS);

//--login type--//
const LOGIN_TYPE = {
  EMAIL: 1,
  PHONE: 2,
};
const VALID_LOGIN_TYPE = Object.values(LOGIN_TYPE);

//--delivery options--//
const DELIVERY_OPTIONS = {
  STANDARD: 1,
  EXPRESS: 2,
};
const VALID_DELIVERY_OPTIONS = Object.values(DELIVERY_OPTIONS);

//--order status--//
const ORDER_STATUS = {
  PENDING: 1,
  ACCEPTED: 2,
  READY_TO_DISPATCH: 3,
  CANCELLED: 4,
  DELIVERED: 5,
};
const VALID_ORDER_STATUS = Object.values(ORDER_STATUS);

//--payment status--//
const PAYMENT_STATUS = {
  PENDING: 1,
  PAID: 2,
  FAILED: 3,
};
const VALID_PAYMENT_STATUS = Object.values(PAYMENT_STATUS);

//--notification types--//
const NOTIFICATION_TYPES = {
  NEW_ORDER: 1,
  ORDER_STATUS_UPDATE: 2,
  PAYMENTS: 3,
  GENERAL_ALERT: 4,
  LOW_STOCK_ALERTS: 5,
};
const VALID_NOTIFICATION_TYPES = Object.values(NOTIFICATION_TYPES);

//--consultation type--//
const CONSULTATION_TYPE = {
  VIDEO: 1,
  AUDIO: 2,
  CHAT: 3,
};
const VALID_CONSULTATION_TYPE = Object.values(CONSULTATION_TYPE);

//--gender--//
const GENDER = {
  MALE: "male",
  FEMALE: "female",
};
const VALID_GENDER = Object.values(GENDER);

//--booking status--//
const BOOKING_STATUS = {
  PENDING: 1,
  COMPLETED: 2,
  CANCEL: 3,
};
const VALID_BOOKING_STATUS = Object.values(BOOKING_STATUS);

//--prescription share status--//
const PRESCRIPTION_SHARE_STATUS = {
  SAVE_AS_DRAFT: 1,
  SHARE_WITH_PATIENT: 2,
};
const VALID_PRESCRIPTION_SHARE_STATUS = Object.values(
  PRESCRIPTION_SHARE_STATUS,
);

//--address type--//
const ADDRESS_TYPE = {
  HOME: 1,
  OFFICE: 2,
  FAIMLY_FRIENDS: 3,
  OTHER: 4,
};
const VALID_ADDRESS_TYPE = Object.values(ADDRESS_TYPE);

//--cms type--//
const CMS_TYPE = {
  ABOUT_US: 1,
  TERMS_AND_CONDITIONS: 2,
  PRIVACY_POLICY: 3,
};
const VALID_CMS_TYPE = Object.values(CMS_TYPE);

//--Ride type--//
const RIDE_TYPE = {
  NOW: 1,
  LATER: 2,
};
const VALID_RIDE_TYPE = Object.values(RIDE_TYPE);

//--Ride type--//
const VEHICLE_TYPE = {
  CAR: 1,
  BIKE: 2,
  AUTO: 3,
};
const VALID_VEHICLE_TYPE = Object.values(VEHICLE_TYPE);

//--jwt token type--//
const JWT_TOKEN_TYPE = {
  LOGIN: 1,
  FORGOT_PASSWORD_OTP_VERIFICATION: 2,
  LOGIN_OTP_VERIFICATION: 3,
};

//--default ride search area--//
const RIDE_SEARCH_AREA = {
  INITIAL: 5000, // in meteres
};

//--queues--//
const QUEUES = {
  SEND_REQUEST_TO_NEARBY_DRIVERS_QUEUE: "send-request-nearby-drivers",
};

//--socket events--//
const SOCKET_EVENTS = {
  TRIP_REQUEST: "trip_request",
  TRIP_REQUEST_ACCEPTED_BY_DRIVER: "trip_request_accepted_by_driver",
  TRIP_REQUEST_ACCEPTED_BY_USER: "trip_request_accepted_by_user",
};

//--trip status--//
const TRIP_STATUS = {
  PENDING: 1,
  DRIVER_ACCEPTED: 2,
  DRIVER_ARRIVED: 3,
  TRIP_STARTED: 4,
  TRIP_ENDED: 5,
  DRIVER_NO_SHOW: 6, //driver did not arrived at pickup location
  CUSTOMER_NO_SHOW: 7, //customer is not available at pickup location
};
const VALID_TRIP_STATUS = Object.values(TRIP_STATUS);

export {
  VALID_RECORD_STATUS,
  RECORD_STATUS,
  VALID_USER_ROLES,
  USER_ROLES,
  STATUS,
  VALID_STATUS,
  VALID_LOGIN_TYPE,
  LOGIN_TYPE,
  DELIVERY_OPTIONS,
  VALID_DELIVERY_OPTIONS,
  ORDER_STATUS,
  VALID_ORDER_STATUS,
  PAYMENT_STATUS,
  VALID_PAYMENT_STATUS,
  VALID_NOTIFICATION_TYPES,
  NOTIFICATION_TYPES,
  CONSULTATION_TYPE,
  VALID_CONSULTATION_TYPE,
  VALID_GENDER,
  BOOKING_STATUS,
  VALID_BOOKING_STATUS,
  VALID_PRESCRIPTION_SHARE_STATUS,
  PRESCRIPTION_SHARE_STATUS,
  VALID_ADDRESS_TYPE,
  ADDRESS_TYPE,
  VALID_CMS_TYPE,
  CMS_TYPE,
  VALID_RIDE_TYPE,
  RIDE_TYPE,
  VALID_VEHICLE_TYPE,
  VEHICLE_TYPE,
  JWT_TOKEN_TYPE,
  RIDE_SEARCH_AREA,
  QUEUES,
  SOCKET_EVENTS,
  VALID_TRIP_STATUS,
  TRIP_STATUS,
};
