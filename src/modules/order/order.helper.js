import { ORDER_STATUS } from "../../constants/index.js";
import { ThrowError } from "../../error/errorHandler.js";
import { responseMessage } from "../../utils/response.messages.js";

//--check valid order transition--//
export const validOrderStatusTransition = ({ orderDetails, orderStatus }) => {
  const previousOrderStatus = orderDetails.orderStatus;
  const orderStatusTransition = {
    [ORDER_STATUS.PENDING]: [ORDER_STATUS.ACCEPTED, ORDER_STATUS.CANCELLED],
    [ORDER_STATUS.ACCEPTED]: [
      ORDER_STATUS.READY_TO_DISPATCH,
      ORDER_STATUS.CANCELLED,
    ],
    [ORDER_STATUS.READY_TO_DISPATCH]: [
      ORDER_STATUS.DELIVERED,
      ORDER_STATUS.CANCELLED,
    ],
    [ORDER_STATUS.DELIVERED]: [],
    [ORDER_STATUS.CANCELLED]: [],
  };
  if (orderStatusTransition[previousOrderStatus].includes(orderStatus)) {
    return true;
  } else {
    ThrowError(`invalid_order_status`, 400, {
      validOrderStatus: orderStatusTransition[previousOrderStatus],
    });
  }
};

const ORDER_NOTIFICATION_MAP = {
  [ORDER_STATUS.PENDING]: {
    title: "order_placed_notification_title",
    description: "order_placed_notification_description",
  },
  [ORDER_STATUS.ACCEPTED]: {
    title: "order_accepted_notification_title",
    description: "order_accepted_notification_description",
  },
  [ORDER_STATUS.READY_TO_DISPATCH]: {
    title: "order_ready_notification_title",
    description: "order_ready_notification_description",
  },
  [ORDER_STATUS.CANCELLED]: {
    title: "order_cancelled_notification_title",
    description: "order_cancelled_notification_description",
  },
  [ORDER_STATUS.DELIVERED]: {
    title: "order_delivered_notification_title",
    description: "order_delivered_notification_description",
  },
};

//--get notification according to order status--//
export const getOrderNotification = ({ orderStatus }) => {
  const config = ORDER_NOTIFICATION_MAP[orderStatus];
  return {
    title: responseMessage({ title: config.title }),
    description: responseMessage({ title: config.description }),
  };
};
