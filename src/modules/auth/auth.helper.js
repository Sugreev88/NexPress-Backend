import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import mongoose from "mongoose";
import { ObjectId } from "mongodb";
import { v4 as uuidv4 } from "uuid";
import { ThrowError } from "../../error/errorHandler.js";

const { SECRET_ENC_DEC_KEY, SECRET_JWT } = process.env;

//--generate otp--//
export const generateOtp = async () => {
  // const otp = Math.floor(10000 + Math.random() * 90000); // Generates a random number between 10000 and 99999
  const otp = 123456; // static otp
  const saltRounds = 10;
  const hashedOtp = await bcrypt.hash(otp.toString(), saltRounds);
  return { otp, hashedOtp };
};

//--hash password--//
export const hashData = async (dataToHash) => {
  const saltRounds = 12;
  return await bcrypt.hash(dataToHash, saltRounds);
};

//--convert _id into objectId--//
export const convertToObjectId = (id) => {
  if (id instanceof mongoose.Types.ObjectId) {
    return id;
  } else {
    return ObjectId.createFromHexString(id);
  }
};

//--generate random jwt key--//
function generateJwtSecret(length = 64) {
  // length = bytes → final string is twice as long (hex encoding)
  return crypto.randomBytes(length).toString("hex");
}

//--compare hashed data--//
export const compareHashedData = async (hashData, data) => {
  return await bcrypt.compare(data?.toString(), hashData);
};

//--get pagination params--//
export const getPaginationParams = (data) => {
  const { page, limit } = data;
  const pageNumber = Number(page) || 1;
  const limitNumber = Number(limit) || 10;
  const skip = (pageNumber - 1) * limitNumber;
  return { pageNumber, limitNumber, skip };
};

//--encrypt data--//
export const encrypt = (data) => {
  const jsonData = data;
  const dataString = JSON.stringify(jsonData);

  const iv = crypto.randomBytes(16); // Initialization vector
  const cipher = crypto.createCipheriv(
    "aes-256-cbc",
    Buffer.from(SECRET_ENC_DEC_KEY || "", "hex"),
    iv,
  );
  let encrypted = cipher.update(dataString, "utf8", "hex");
  encrypted += cipher.final("hex");
  return `${iv.toString("hex")}.${encrypted}`; // Return IV + encrypted data
};

//--decrypt data--//
export const decrypt = (encryptedData) => {
  const [ivHex, encryptedText] = encryptedData.split(".");
  const iv = Buffer.from(ivHex, "hex");
  const decipher = crypto.createDecipheriv(
    "aes-256-cbc",
    Buffer.from(SECRET_ENC_DEC_KEY || "", "hex"),
    iv,
  );
  let decrypted = decipher.update(encryptedText, "hex", "utf8");
  decrypted += decipher.final("utf8");
  const jsonData = JSON.parse(decrypted);
  return jsonData;
};

//--extract jwt token data--//
export const extractJwtTokenData = (req) => {
  const authorizationHeader = req.headers?.["authorization"];
  console.log(req.headers, "kjhgfdsdfg");
  if (!authorizationHeader) {
    return false;
  }
  const token = authorizationHeader?.split?.(" ")?.[1] || req.headers.authtoken;
  if (!token) {
    return false;
  }
  const decoded = jwt.verify(token, SECRET_JWT);
  return { ...decoded, token };
};

//--generate otp verififcation jwt token--//
export function generateOtpVerificationJwtToken(tokenType) {
  return jwt.sign(
    {
      id: uuidv4(), // unique token ID
      ...(tokenType ? { type: tokenType } : {}),
    },
    SECRET_JWT,
    {
      expiresIn: "5m",
    },
  );
}

//--generate jwt token--//
export const generate_Login_JWT_Token = (userId) => {
  return jwt.sign(
    {
      _id: userId,
      id: uuidv4(),
    },
    SECRET_JWT,
  );
};

//--get current year--//
export const getCurrentYear = () => {
  return new Date().getFullYear();
};

//--get start and end of day--//
export const getStartAndEndOfDay = () => {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);

  return { startOfDay, endOfDay };
};

//--check id equals--//
export const checkIdEquals = await ((id1, id2) => {
  return id1?.toString() === id2?.toString();
});

//--check role exists--//
export const checkRoleExists = (req) => {
  const role = req.body?.role;
  if (!role) ThrowError(`role_is_required`);
};

//--extract user id from jwt token--//
export const extractUserIdFromJwtToken = (token) => {
  const decoded = jwt.verify(token, SECRET_JWT);
  return decoded?._id;
};
