import { RECORD_STATUS } from "../../constants/index.js";
import { DEFAULT_FILTER } from "../../db/db.defaults.js";
import { ThrowError } from "../../error/errorHandler.js";
import { convertToObjectId, getPaginationParams } from "../auth/auth.helper.js";
import { cmsRepository } from "./cms.repository.js";
import { contactSupportRepository } from "./contactSupport/contact-support.repository.js";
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
  const { id } = data;
  const updatedFaqDetails = await faqRepository.findAndUpdateFaq({
    filter: { _id: id, ...DEFAULT_FILTER },
    data: data,
    options: { new: true },
  });
  if (!updatedFaqDetails) {
    ThrowError(`invalid_id`);
  } else {
    return updatedFaqDetails;
  }
};

//--delete faq details--//
export const deleteFaqDetails = async (data) => {
  const { id } = data;
  const updatedFaqDetails = await faqRepository.updateFaq({
    filter: { _id: id, ...DEFAULT_FILTER },
    data: {
      recordStatus: RECORD_STATUS.DELETED,
    },
  });
  if (updatedFaqDetails.matchedCount === 0) {
    ThrowError(`invalid_id`);
  } else {
    return;
  }
};

//--add contact us details--//
export const addContactusDetails = async (data) => {
  return await contactSupportRepository.createContactSupport(data);
};
