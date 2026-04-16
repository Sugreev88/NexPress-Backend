import { RECORD_STATUS } from "../constants/index.js";

//--default filter--//
const DEFAULT_FILTER = {
  recordStatus: { $ne: RECORD_STATUS.DELETED },
};

//--default projection--//
export const DEFAULT_PROJECTION = {
  createdAt: 0,
  updatedAt: 0,
  __v: 0,
};

export { DEFAULT_FILTER };
