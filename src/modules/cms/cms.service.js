import { DEFAULT_FILTER } from "../../db/db.defaults.js";
import { ThrowError } from "../../error/errorHandler.js";
import { convertToObjectId, getPaginationParams } from "../auth/auth.helper.js";
import { cmsRepository } from "./cms.repository.js";
import { faqRepository } from "./faq/faq.repository.js";

//--update cms details--//
export const updateCmsDetails = async (data) => {
  const { type, description, role } = data;
  return await cmsRepository.findAndUpdateCms({
    filter: { type, role },
    data: { $set: { description } },
    options: { new: true, upsert: true },
  });
};

//--get cms details--//
export const getCmsDetails = async (data) => {
  const { type, role } = data;
  return await cmsRepository.findCms({ filter: { type, role } });
};

//--get all faqs--//
export const getFaqs = async (data) => {
  const { id, role } = data;
  const { limitNumber, skip } = getPaginationParams(data); //get pagination params

  //search query
  const searchQuery = {
    ...(id ? { _id: convertToObjectId(id) } : {}),
    ...DEFAULT_FILTER,
    ...(role ? { role: Number(role) } : {}),
  };

  //search pipeline
  const searchPipeline = [
    {
      $match: searchQuery,
    },
    { $sort: { createdAt: -1 } },
    { $skip: skip },
    { $limit: limitNumber },
  ];

  const [faqsData, count] = await Promise.all([
    faqRepository.faqAggregation({ pipeline: searchPipeline }),
    faqRepository.faqCounts(searchQuery),
  ]);
  return { faqsData, count };
};

//--add new faq--//
export const addNewFaq = async (data) => {
  return await faqRepository.createFaq(data);
};

//--update faq details--//
export const updateFaqDetails = async (data) => {
  const updatedFaqDetails = await cmsRepository.updateFaq(data);
  if (!updatedFaqDetails) {
    ThrowError(`invalid_id`);
  } else {
    return;
  }
};

//--delete faq details--//
export const deleteFaqDetails = async (data) => {
  const updatedFaqDetails = await cmsRepository.deleteFaq(data);
  if (!updatedFaqDetails) {
    ThrowError(`invalid_id`);
  } else {
    return;
  }
};

//--add contact us details--//
export const addContactusDetails = async (data) => {
  const addedData = await cmsRepository.addContactUs(data);

  //add problem description as first message
  const { role, userId } = data;
  const { _id, description } = addedData;
  await replyContactUs({
    role: role,
    id: _id,
    userId: userId,
    message: description,
  });
  return addedData;
};

//--get contact us details--//
export const getContactusDetails = async (data) => {
  const { role, id } = data;
  const { contactUsDetails, countContactUs } =
    await cmsRepository.fetchContactUsDetails(data);

  //fetch total contact us counts
  const { totalOpenTicketsCount, totalClosedTicketCount } =
    await cmsRepository.countTotalContactUs();

  if (id) {
    await cmsRepository.updateReadCountsToZero(data);
    const messages = contactUsDetails[0]?.messages || [];
    messages.forEach((msg) => {
      if (msg.personType === role) {
        msg.userType = SENDER_PERSON_TYPE;
      } else {
        msg.userType = RECEIVER_PERSON_TYPE;
      }
    });
  }

  return {
    contactUsDetails,
    countContactUs,
    totalOpenTicketsCount,
    totalClosedTicketCount,
  };
};

//--get user contact us details--//
export const getUserContactusDetails = async (data) => {
  const { role, id } = data;
  const { contactUsDetails, countContactUs } =
    await cmsRepository.fetchUserContactUsDetails(data);

  if (id) {
    await cmsRepository.updateReadCountsToZero(data);
    const messages = contactUsDetails[0]?.messages || [];
    messages.forEach((msg) => {
      if (msg.personType === role) {
        msg.userType = SENDER_PERSON_TYPE;
      } else {
        msg.userType = RECEIVER_PERSON_TYPE;
      }
    });
  }

  return {
    contactUsDetails,
    countContactUs,
  };
};

//--reply contact us--//
export const replyContactUs = async (data) => {
  const { role, id } = data;
  const updatedDetails = await cmsRepository.updateContactUsMessage(data);
  if (!updatedDetails) ThrowError(`invalid_id`);

  //increment unread counts for opposite role
  await cmsRepository.incrementReadCounts({ role, id });

  //send notification to user
  if (role === ADMIN_PROFILE) {
    const { userId, role } = updatedDetails;
    await sendPushNotification({
      userId: userId,
      title: responseMessage("admin_support_ticket_reply_title"),
      description: responseMessage("admin_support_ticket_reply_description"),
      role: role,
      notificationData: {
        notificationType: OTHER_NOTIFICATION_TYPE,
        action: CONTACT_SUPPORT_NOTIFICATION_ACTION,
        role: role,
        chatId: id,
      },
    });
  }
  return updatedDetails;
};

//--get contact support topics list--//
export const getContactSupportTopics = async () => {
  return supportTopics;
};

//--close contact support ticket--//
export const closeContactSupportTickket = async (data) => {
  return await cmsRepository.closeContactUsStatus(data);
};

//--mark contact support ticket query as solved--//
export const markContactSupportQueryTicketAsSolved = async (data) => {
  return await cmsRepository.markQueryAsSolved(data);
};
