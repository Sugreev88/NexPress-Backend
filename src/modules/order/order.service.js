import {
  DELIVERY_OPTIONS,
  NOTIFICATION_TYPES,
  ORDER_STATUS,
  USER_ROLES,
} from "../../constants/index.js";
import { DEFAULT_FILTER } from "../../db/db.defaults.js";
import { ThrowError } from "../../error/errorHandler.js";
import { convertToObjectId, getPaginationParams } from "../auth/auth.helper.js";
import { orderRepository } from "./order.repository.js";
import {
  fetchMedicineDetailsById,
  updateInventory,
} from "../inventory/inventory.service.js";
import { emptyCart, getCartSummary } from "../cart/cart.service.js";
import {
  getOrderNotification,
  validOrderStatusTransition,
} from "./order.helper.js";
import { sendPushNotification } from "../notification/notification.service.js";
import { responseMessage } from "../../utils/response.messages.js";

//--place order--//
export const placeOrder = async (data) => {
  const { userId, deliveryOption, addressId } = data;

  //cart summary
  const cartSummary = await getCartSummary({ userId, deliveryOption });
  const products = cartSummary?.productDetails;
  const billingSummary = cartSummary?.billing;
  if (products.length === 0) ThrowError(`cart_is_empty`);
  const outOfStockProducts = products.filter((p) => p.outOfStock);
  if (outOfStockProducts.length > 0) ThrowError(`some_prod_are_out_of_stock`);

  //seller id
  const sellerId = products[0]?.product?.userId;

  //order will place only with same pharmacy
  const isSamePharmacy = checkSamePharmacyProducts(products);
  if (!isSamePharmacy)
    ThrowError(`order_can_be_placed_with_same_pharmmacy_vendor`);

  //place order
  const orderData = {
    deliveryOption: deliveryOption,
    userId: userId,
    sellerId: sellerId,
    addressId: addressId,
    products: products,
    billingSummary: billingSummary,
  };
  const orderDetails = await orderRepository.createOrder(orderData);

  //update inventory
  await updateInventory({ products, type: "-ve" });

  //empty cart
  await emptyCart({ userId });

  //send notification to pharmacy vendor
  await sendPushNotification({
    users: [sellerId],
    title: responseMessage({ title: "new_order_placed_notification_title" }),
    description: responseMessage({
      title: "new_order_placed_notification_description",
    }),
    notificationData: { customOrderId: orderDetails.customOrderId },
    notificationType: NOTIFICATION_TYPES.NEW_ORDER,
  });

  return orderDetails;
};

//--fetch orders--//
export const fetchOrders = async (data) => {
  const { role } = data;
  let orderDetails = [];
  switch (role) {
    case USER_ROLES.CUSTOMER:
      orderDetails = await fetchCustomerOrders(data);
      break;
    case USER_ROLES.PHARMACY:
      orderDetails = await fetchPharmacyOrders(data);
      break;
  }
  return orderDetails;
};

//--fetch customer orders--//
export const fetchCustomerOrders = async (data) => {
  const { id, userId, orderStatus } = data;

  //get pagination params
  const { limitNumber, skip } = getPaginationParams(data);

  const filter = {
    ...(id ? { _id: convertToObjectId(id) } : {}),
    ...(orderStatus ? { orderStatus: Number(orderStatus) } : {}),
    userId: userId,
  };
  const pipeline = [
    { $match: filter },
    ...(id
      ? [
          {
            $lookup: {
              from: "inventories",
              let: { productIds: "$products.productId" }, // array of productIds
              pipeline: [
                {
                  $match: {
                    $expr: {
                      $in: ["$_id", "$$productIds"], // match all products
                    },
                  },
                },
              ],
              as: "productDetails",
            },
          },
          {
            $addFields: {
              products: {
                $map: {
                  input: "$products",
                  as: "p",
                  in: {
                    productId: "$$p.productId",
                    quantity: "$$p.quantity",

                    product: {
                      $arrayElemAt: [
                        {
                          $filter: {
                            input: "$productDetails",
                            as: "pd",
                            cond: {
                              $eq: ["$$pd._id", "$$p.productId"],
                            },
                          },
                        },
                        0,
                      ],
                    },
                  },
                },
              },
            },
          },
        ]
      : []),
    { $project: { productDetails: 0 } },
    { $sort: { createdAt: -1 } },
    { $skip: skip },
    { $limit: limitNumber },
  ];

  //fetch details and count
  const details = await orderRepository.OrderAggregation({ pipeline });

  return id ? details[0] : details;
};

//--fetch pharmacy orders--//
export const fetchPharmacyOrders = async (data) => {
  const { id, userId, orderStatus } = data;

  //get pagination params
  const { limitNumber, skip } = getPaginationParams(data);

  const filter = {
    ...(id ? { _id: convertToObjectId(id) } : {}),
    ...(orderStatus ? { orderStatus: Number(orderStatus) } : {}),
    sellerId: userId,
  };

  const pipeline = [
    { $match: filter },
    {
      $lookup: {
        from: "users",
        let: { userId: "$userId" }, // array of productIds
        pipeline: [
          {
            $match: {
              $expr: {
                $eq: ["$_id", "$$userId"], // match all products
              },
            },
          },
          {
            $project: {
              fullName: 1,
              createdAt: 1,
              photo: 1,
            },
          },
        ],
        as: "customerDetails",
      },
    },
    {
      $unwind: {
        path: "$customerDetails",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $lookup: {
        from: "inventories",
        let: { productIds: "$products.productId" }, // array of productIds
        pipeline: [
          {
            $match: {
              $expr: {
                $in: ["$_id", "$$productIds"], // match all products
              },
            },
          },
        ],
        as: "productDetails",
      },
    },
    {
      $addFields: {
        products: {
          $map: {
            input: "$products",
            as: "p",
            in: {
              productId: "$$p.productId",
              quantity: "$$p.quantity",

              product: {
                $arrayElemAt: [
                  {
                    $filter: {
                      input: "$productDetails",
                      as: "pd",
                      cond: {
                        $eq: ["$$pd._id", "$$p.productId"],
                      },
                    },
                  },
                  0,
                ],
              },
            },
          },
        },
      },
    },
    { $project: { productDetails: 0 } },
    { $sort: { createdAt: -1 } },
    { $skip: skip },
    { $limit: limitNumber },
  ];

  //fetch details
  const details = await orderRepository.OrderAggregation({ pipeline });
  return id ? details[0] : details;
};

//--check cart has same pharmacyproducts--//
const checkSamePharmacyProducts = (products) => {
  const pharmacyVendorIds = products.map((p) => p.product?.userId?.toString());
  return pharmacyVendorIds.every((val) => val === pharmacyVendorIds[0]);
};

//--update order status--//
export const updateOrderStatus = async (data) => {
  const { userId, orderStatus, orderId, role } = data;

  const orderDetails = await orderRepository.findOrder({
    filter: {
      _id: orderId,
      sellerId: userId,
    },
  });
  if (!orderDetails) ThrowError(`invalid_order_id`);

  //check valid order status transition
  validOrderStatusTransition({ orderDetails, orderStatus });

  //update order status
  const dataToUpdate = { orderStatus };
  if (orderStatus === ORDER_STATUS.DELIVERED) {
    dataToUpdate.orderDeliveredAt = new Date();
  }
  await orderRepository.updateOrder({
    filter: { _id: orderId, sellerId: userId },
    data: dataToUpdate,
  });

  if (role === USER_ROLES.PHARMACY) {
    //send notification to customer
    const customerId = orderDetails?.userId;
    const { title, description } = getOrderNotification({ orderStatus });
    await sendPushNotification({
      users: [customerId],
      title: title,
      description: description,
      notificationType: NOTIFICATION_TYPES.ORDER_STATUS_UPDATE,
    });
  }

  return;
};
