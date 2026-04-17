import { DELIVERY_OPTIONS, USER_ROLES } from "../../constants/index.js";
import { DEFAULT_FILTER } from "../../db/db.defaults.js";
import { ThrowError } from "../../error/errorHandler.js";
import { convertToObjectId, getPaginationParams } from "../auth/auth.helper.js";
import { cartRepository } from "./cart.repository.js";
import { fetchMedicineDetailsById } from "../inventory/inventory.service.js";

//--add to cart--//
export const addToCart = async (data) => {
  const { productId, userId } = data;

  // check stock details
  await checkStockDetails(data);

  //add product to cart
  await updateCartItems({ userId, productId, quantity: 1 });

  return;
};

//--remove item from cart--//
export const removeItemFromCart = async (data) => {
  const { productId, userId } = data;

  //remove item to cart
  await updateCartItems({ userId, productId, quantity: -1 });
  return;
};

//--check product stock status--//
const checkStockDetails = async (data) => {
  const { productId, quantity } = data;
  const productDetails = await fetchMedicineDetailsById({ id: productId });
  if (!productDetails) ThrowError(`invalid_product_id`);

  const productStock = productDetails?.stock;
  if (productStock < quantity) ThrowError(`out_of_stock`);
  return true;
};

//--update cart items--//
export const updateCartItems = async ({ userId, productId, quantity }) => {
  // 1️⃣ Try to update existing product
  const filter = { userId, "products.productId": productId };
  const dataToUpdate = {
    $inc: { "products.$.quantity": quantity },
  };
  const updateResult = await cartRepository.updateCart({
    filter,
    data: dataToUpdate,
  });

  // 2️⃣ If product not found → push new product (only if quantity > 0)
  if (updateResult.matchedCount === 0 && quantity > 0) {
    await cartRepository.updateCart({
      filter: { userId },
      data: {
        $setOnInsert: { userId }, // create cart if not exists
        $push: {
          products: {
            productId: productId,
            quantity,
          },
        },
      },
      options: { upsert: true },
    });
  }

  // 3️⃣ Remove product if quantity <= 0
  await cartRepository.updateCart({
    filter: { userId },
    data: {
      $pull: {
        products: { quantity: { $lte: 0 } },
      },
    },
  });

  return { success: true };
};

//--cart summary--//
export const getCartSummary = async (data) => {
  const { userId, deliveryOption, prescription } = data;

  const filter = {
    userId: userId,
  };
  const pipeline = [
    { $match: filter },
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
        productDetails: {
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
              amount: {
                $let: {
                  vars: {
                    prod: {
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
                  in: {
                    $multiply: [
                      "$$p.quantity",
                      {
                        $ifNull: [
                          "$$prod.discountedPrice", // ✅ use discounted if exists
                          "$$prod.mrp", // fallback to mrp
                        ],
                      },
                    ],
                  },
                },
              },
              // ✅ SIMPLE & CORRECT OUT OF STOCK LOGIC
              outOfStock: {
                $let: {
                  vars: {
                    prod: {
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
                  in: {
                    $or: [
                      // product not found
                      { $eq: ["$$prod", null] },

                      // no stock
                      {
                        $lte: [{ $ifNull: ["$$prod.quantity", 0] }, 0],
                      },
                      {
                        $lt: [
                          { $ifNull: ["$$prod.quantity", 0] },
                          "$$p.quantity",
                        ],
                      },
                    ],
                  },
                },
              },
            },
          },
        },
      },
    },
    // 🔥 Billing calculation
    {
      $addFields: {
        billing: {
          $let: {
            vars: {
              calc: {
                $reduce: {
                  input: "$productDetails",
                  initialValue: {
                    subtotal: 0,
                    discount: 0,
                  },
                  in: {
                    subtotal: {
                      $add: [
                        "$$value.subtotal",
                        {
                          $multiply: ["$$this.quantity", "$$this.product.mrp"],
                        },
                      ],
                    },
                    discount: {
                      $add: [
                        "$$value.discount",
                        {
                          $multiply: [
                            "$$this.quantity",
                            {
                              $subtract: [
                                "$$this.product.mrp",
                                "$$this.product.discountedPrice",
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  },
                },
              },
            },
            in: {
              subtotal: "$$calc.subtotal",
              discount: "$$calc.discount",
              deliveryFee: {
                $cond: [
                  { $eq: [Number(deliveryOption), DELIVERY_OPTIONS.EXPRESS] },
                  50,
                  0,
                ],
              },
              totalPayable: {
                $add: [
                  {
                    $subtract: ["$$calc.subtotal", "$$calc.discount"],
                  },
                  {
                    $cond: [
                      {
                        $eq: [Number(deliveryOption), DELIVERY_OPTIONS.EXPRESS],
                      },
                      50,
                      0,
                    ],
                  },
                ],
              },
            },
          },
        },
      },
    },

    { $project: { productDetails: 1, billing: 1 } },
    { $sort: { createdAt: -1 } },
  ];

  //fetch details and count
  const details = await cartRepository.CartAggregation({ pipeline });

  return details[0];
};

//--make cart empty--//
export const emptyCart = async ({ userId }) => {
  const filter = { userId: userId };
  const data = { products: [] };
  return await cartRepository.updateCart({ filter, data });
};
