import { STATUS } from "../../constants/index.js";
import { DEFAULT_PROJECTION } from "../../db/db.defaults.js";
import { convertToObjectId, getPaginationParams } from "../auth/auth.helper.js";
import { notificationSettingRepository } from "./notification-setting.repository.js";
import { notificationRepository } from "./notification.repository.js";

//--fetch notifications--//
export const fetchNotifications = async (data) => {
  const { id, userId } = data;

  //get pagination params
  const { limitNumber, skip } = getPaginationParams(data);

  const filter = {
    ...(id ? { _id: convertToObjectId(id) } : {}),
    userId: userId,
  };

  const pipeline = [
    { $match: filter },
    { $sort: { createdAt: -1 } },
    {
      $project: {
        ...DEFAULT_PROJECTION,
      },
    },
    { $skip: skip },
    { $limit: limitNumber },
  ];

  //fetch details
  const notificationDetails =
    await notificationRepository.notificationAggregation({
      pipeline,
    });

  //mark notification as read
  await updateNotificationReadStatus({
    notifications: notificationDetails,
    userId,
  });
  return id ? notificationDetails[0] : notificationDetails;
};

//--update notification read status--//
export const updateNotificationReadStatus = async ({
  notifications,
  userId,
}) => {
  const notificationIds = notifications.map((n) => n._id);
  const filter = {
    _id: { $in: notificationIds },
    userId: userId,
    readStatus: STATUS.FALSE,
  };
  const dataToUpdate = {
    $set: { readStatus: STATUS.TRUE },
  };
  await notificationRepository.updateManyNotifications({
    filter,
    data: dataToUpdate,
  });
  return;
};

//--send notification (global function to send notification)--//
export const sendPushNotification = async (data) => {
  const {
    users,
    title,
    description,
    notificationType,
    senderId,
    notificationData,
  } = data;

  const usersNotificationData = [];
  for (const user of users) {
    const userNotificationData = {
      title: title,
      description: description,
      userId: user,
      senderId: senderId,
      notificationData: notificationData,
      notificationType: notificationType,
    };
    usersNotificationData.push(userNotificationData);
  }

  //add notification in db
  await notificationRepository.insertManyNotification({
    data: usersNotificationData,
  });
  return;
};

//--update notification settings--//
export const updateNotificationSettings = async (data) => {
  const { userId, allowedNotifications } = data;
  const filter = { userId: userId };
  const options = { new: true, upsert: true };
  return await notificationSettingRepository.findAndUpdateNotificationSetting({
    filter,
    data,
    options,
  });
};

//--get notification settings--//
export const getNotificationSettings = async (data) => {
  const { userId } = data;
  const filter = { userId: userId };
  return await notificationSettingRepository.findNotificationSetting({
    filter,
  });
};
