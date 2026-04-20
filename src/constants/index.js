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
};
