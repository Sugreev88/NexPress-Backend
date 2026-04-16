import { send_Response } from "../middleware/httpResponse.js";
import { tryCatchHandler } from "./tryCatchWrapper.js";

const check_EmptyJson = tryCatchHandler(async (req, res, next) => {
  const input = req.body;
  const isEmpty = (obj) =>
    Object.keys(obj).length === 0 && obj.constructor === Object;
  if (isEmpty(input)) {
    req.httpStatus = 400;
    req.statusCode = 0;
    req.message = "empty_Json";
    req.data = null;
    req.count = 0;
    await send_Response(req, res, next);
  } else {
    next();
  }
});

export { check_EmptyJson };
