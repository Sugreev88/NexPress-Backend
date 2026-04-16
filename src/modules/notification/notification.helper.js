import { ORDER_STATUS } from "../../constants/index.js";
import { ThrowError } from "../../error/errorHandler.js";

//--check valid notification transition--//
export const validNotificationStatusTransition = ({
  notificationDetails,
  notificationStatus,
}) => {
  const previousNotificationStatus = notificationDetails.notificationStatus;
  const notificationStatusTransition = {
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
  if (
    notificationStatusTransition[previousNotificationStatus].includes(
      notificationStatus,
    )
  ) {
    return true;
  } else {
    ThrowError(`invalid_notification_status`, 400, {
      validNotificationStatus:
        notificationStatusTransition[previousNotificationStatus],
    });
  }
};
