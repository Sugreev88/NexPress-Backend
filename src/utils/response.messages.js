//success responses//
const responseMessage = ({ title, lang = "en", key }) => {
  const messages = {
    url_not_exists: {
      en: `Invalid api url`,
    },
    already_exists: {
      en: `${key} already exists`,
    },
    invalid_pass: {
      en: "Password is invalid",
    },
    token_not_found_header: {
      en: `Token not found in request header`,
    },
    invalid_otp_jwt_token: {
      en: `Invalid otp verification token`,
    },
    invalid_Otp: {
      en: `Invalid OTP, Please try again`,
    },
    role_is_required: {
      en: `Role is required`,
    },
    invalid_role: {
      en: `Role is invalid`,
    },
    user_not_found: {
      en: `User not found`,
    },
    invalid_email: {
      en: `Invalid email`,
    },
    Invalid_user_role: {
      en: `Invalid user role`,
    },
    invalid_id: {
      en: `Invalid id`,
    },
    invalid_product_id: {
      en: `Invalid product id`,
    },
    success_remove_cart: {
      en: "Item removed from your cart",
    },
    success_add_cart: {
      en: "Item added to your cart",
    },
    success_place_order: {
      en: "Order placed successfully",
    },
    some_prod_are_out_of_stock: {
      en: "Some items in your cart are currently out of stock. Please update your cart to proceed.",
    },
    cart_is_empty: {
      en: "Cart is empty",
    },
    invalid_order_id: {
      en: "Invalid order id",
    },
    invalid_order_status: {
      en: "Invalid order status",
    },
    success_update_order_status: {
      en: "Order status updated successfully",
    },
    order_can_be_placed_with_same_pharmmacy_vendor: {
      en: "Please select products from a single pharmacy vendor to place the order",
    },
    new_order_placed_notification_title: {
      en: "New Order Received",
    },
    new_order_placed_notification_description: {
      en: "You have received a new order. Please review and process it.",
    },

    order_accepted_notification_title: {
      en: "Order Accepted",
    },
    order_accepted_notification_description: {
      en: "Your order has been accepted by the pharmacy.",
    },

    order_ready_notification_title: {
      en: "Order Ready for Dispatch",
    },
    order_ready_notification_description: {
      en: "Your order is ready and will be dispatched soon.",
    },

    order_cancelled_notification_title: {
      en: "Order Cancelled",
    },
    order_cancelled_notification_description: {
      en: "Your order has been cancelled.",
    },

    order_delivered_notification_title: {
      en: "Order Delivered",
    },
    order_delivered_notification_description: {
      en: "Your order has been successfully delivered.",
    },
    success_logged_in: {
      en: "Successfully logged in",
    },
    success_update_slot_details: {
      en: "Successfully updated slot details",
    },
    invalid_doctor_id: {
      en: "Invalid doctor id",
    },
    invalid_consultation_id: {
      en: "Invalid consultation id",
    },
    slot_unavailable: {
      en: "Slot unavailable",
    },
    new_consultation_booking_notification_title: {
      en: "New Appointment Scheduled",
    },
    new_consultation_booking_notification_description: {
      en: "You have a new consultation booking. Review the appointment details and prepare accordingly.",
    },
    consultation_cancel_notification_title: {
      en: "Consultation Cancelled",
    },
    consultation_cancel_notification_description: {
      en: "Your consultation has been cancelled. If you have any questions, please contact support.",
    },
    booking_already_cancelled: {
      en: `Consultation already cancelled`,
    },
    completed_booking_cant_cancel: {
      en: `Completed consultations cannot be cancelled`,
    },
    success_cancel_booking: {
      en: `Consultation successfully cancelled`,
    },
    id_req_req_query: {
      en: `Id required in request query`,
    },
    cant_edit_shared_prescription: {
      en: `You cannot edit a shared prescription.`,
    },
    admin_not_exists: {
      en: `Admin not exists`,
    },
    invalid_cat_id: {
      en: `Invalid category id`,
    },
    invalid_sub_cat_id: {
      en: `Invalid sub category id`,
    },
    profile_setup_incomplete_for_online: {
      en: "Your profile setup is incomplete. Please complete it to go online.",
    },
    invalid_trip_id: {
      en: "Invalid trip id",
    },
    invalid_cred: {
      en: "Invalid credentials",
    },
  };

  if (!messages[title]) {
    // return messages["success"][lang];
    return false;
  } else {
    return messages[title][lang];
  }
};

export { responseMessage };
