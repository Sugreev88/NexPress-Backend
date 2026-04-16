import {
  NOTIFICATION_TYPES,
  ORDER_STATUS,
  STATUS,
  USER_ROLES,
  VALID_STATUS,
} from "../../constants/index.js";
import { userRepository } from "../user/user.repository.js";

export const fetchHomePageDetails = async (data) => {
  const { userId, role } = data;
  let homePageDetails;
  switch (role) {
    case USER_ROLES.PHARMACY:
      homePageDetails = await fetchPharmacyVendorHomePageDetails({ userId });
      break;
    case USER_ROLES.SUPERVISOR:
      return await fetchSupervisorHomePageDetails({ userId });
    case USER_ROLES.BRAND_AMBASSADOR:
      return {};
    case USER_ROLES.DRIVER:
      return {};
  }
  return homePageDetails;
};

//--fetch pharmacy vendor home pgae details--//
const fetchPharmacyVendorHomePageDetails = async (data) => {
  const { userId } = data;
  const filter = { _id: userId };

  const pipeline = [
    { $match: filter },
    {
      $lookup: {
        from: "notifications",
        let: { userId: "$_id" }, // array of productIds
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  { $eq: ["$userId", "$$userId"] }, // match all products
                  { $eq: ["$readStatus", STATUS.FALSE] }, // match all products
                ],
              },
            },
          },
        ],
        as: "notifications",
      },
    },
    {
      $lookup: {
        from: "notifications",
        let: { userId: "$_id" }, // array of productIds
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  { $eq: ["$userId", "$$userId"] }, // match all products
                  {
                    $or: [
                      {
                        $eq: [
                          "$notificationType",
                          NOTIFICATION_TYPES.NEW_ORDER,
                        ],
                      },
                      {
                        $eq: ["$notificationType", NOTIFICATION_TYPES.PAYMENTS],
                      },
                      {
                        $eq: [
                          "$notificationType",
                          NOTIFICATION_TYPES.LOW_STOCK_ALERTS,
                        ],
                      },
                    ],
                  },
                ],
              },
            },
          },
          // 🔥 Sort latest first
          { $sort: { createdAt: -1 } },
          // 🔥 Take only 5
          { $limit: 5 },
        ],
        as: "recentActivities",
      },
    },
    {
      $lookup: {
        from: "orders",
        let: { sellerId: "$_id" }, // array of productIds
        pipeline: [
          {
            $match: {
              $expr: {
                $eq: ["$sellerId", "$$sellerId"], // match all products
              },
            },
          },
        ],
        as: "orderDetails",
      },
    },
    {
      $addFields: {
        pendingOrders: {
          $size: {
            $filter: {
              input: "$orderDetails",
              as: "order",
              cond: {
                $eq: ["$$order.orderStatus", ORDER_STATUS.PENDING], // 👈 pending
              },
            },
          },
        },
        todayOrders: {
          $size: {
            $filter: {
              input: "$orderDetails",
              as: "order",
              cond: {
                $and: [
                  {
                    $gte: [
                      "$$order.createdAt",
                      {
                        $dateTrunc: {
                          date: "$$NOW",
                          unit: "day",
                        },
                      },
                    ],
                  },
                  {
                    $lt: [
                      "$$order.createdAt",
                      {
                        $dateAdd: {
                          startDate: {
                            $dateTrunc: {
                              date: "$$NOW",
                              unit: "day",
                            },
                          },
                          unit: "day",
                          amount: 1,
                        },
                      },
                    ],
                  },
                ],
              },
            },
          },
        },
        // 🔥 Earnings Today (Delivered Today)
        earningsToday: {
          $sum: {
            $map: {
              input: {
                $filter: {
                  input: "$orderDetails",
                  as: "order",
                  cond: {
                    $and: [
                      {
                        $eq: ["$$order.orderStatus", ORDER_STATUS.DELIVERED],
                      },
                      {
                        $gte: [
                          "$$order.orderDeliveredAt",
                          {
                            $dateTrunc: {
                              date: "$$NOW",
                              unit: "day",
                            },
                          },
                        ],
                      },
                      {
                        $lt: [
                          "$$order.orderDeliveredAt",
                          {
                            $dateAdd: {
                              startDate: {
                                $dateTrunc: {
                                  date: "$$NOW",
                                  unit: "day",
                                },
                              },
                              unit: "day",
                              amount: 1,
                            },
                          },
                        ],
                      },
                    ],
                  },
                },
              },
              as: "order",
              in: "$$order.billingSummary.totalPayable", // 👈 your order amount
            },
          },
        },
        reviewSummary: {
          averageRating: 4.5,
          totalReviews: 105,
        },
        unreadNotificationCount: {
          $size: {
            $ifNull: ["$notifications", []],
          },
        },
      },
    },
    {
      $project: {
        pendingOrders: 1,
        todayOrders: 1,
        earningsToday: 1,
        reviewSummary: 1,
        unreadNotificationCount: 1,
        recentActivities: 1,
      },
    },
  ];
  const homepageDetails = await userRepository.userAggregation({ pipeline });
  return homepageDetails[0];
};
