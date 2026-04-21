import { tryCatchHandler } from "./tryCatchWrapper.js";
import { ThrowError } from "../error/errorHandler.js";
import { extractJwtTokenData } from "../modules/auth/auth.helper.js";
import { userRepository } from "../modules/user/user.repository.js";
import { RECORD_STATUS } from "../constants/index.js";
import { DEFAULT_FILTER } from "../db/db.defaults.js";

//--verify the incoming jwt token--//
const verifyLogintoken = tryCatchHandler(async function (req, res, next) {
  const tokenData = extractJwtTokenData(req);
  if (!tokenData) ThrowError(`token_not_found_header`, 401);

  const userId = tokenData?._id;

  //fetch user details
  const filter = {
    _id: userId,
    ...DEFAULT_FILTER,
  };
  const projection = {
    role: 1,
  };
  const userDetails = await userRepository.findUser({ filter, projection });
  if (!userDetails) ThrowError(`invalid_jwt_token`);
  req.loggedInUser = {
    userId: userDetails?._id,
    role: userDetails?.role,
  };
  next();
});

//--verify the incoming jwt token--//
const verifyOtpToken = tryCatchHandler(async function (req, res, next) {
  const tokenData = extractJwtTokenData(req);
  if (!tokenData) ThrowError(`token_not_found_header`, 401);
  const { token } = tokenData;
  req.loggedInUser = { token };
  next();
});

//--
const allowedRoles = (roles = []) => {
  return (req, res, next) => {
    const { role } = req.loggedInUser;
    if (!roles.includes(role)) {
      ThrowError(`Invalid_user_role`);
    } else {
      next();
    }
  };
};

//--check id is coming in request query or not--//
const isIdExistsInReqQuery = tryCatchHandler(async (req, res, next) => {
  const { id } = req.query;
  if (!id) {
    ThrowError(`id_req_req_query`);
  } else {
    next();
  }
});

export { verifyLogintoken, verifyOtpToken, allowedRoles, isIdExistsInReqQuery };
