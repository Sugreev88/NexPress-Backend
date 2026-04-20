import agoraToken from "agora-token";
import axios from "axios";
const { APP_ID, APP_CERTIFICATE, AGORA_BASE_URL } = process.env;

//--generate agora app token--//
const generateAgoraAppToken = () => {
  const expiryTime = 3600;
  const appToken = agoraToken.ChatTokenBuilder.buildAppToken(
    APP_ID,
    APP_CERTIFICATE,
    parseInt(expiryTime),
  );
  return appToken;
};

//--register user on agora--//
export const registerUserOnAgora = async (data) => {
  const { _id } = data;
  const appToken = generateAgoraAppToken();

  //--register user in agora--//
  const response = await axios.post(
    `${AGORA_BASE_URL}/users`,
    { username: _id },
    {
      headers: {
        Authorization: `Bearer ${appToken}`,
        "Content-Type": "application/json",
      },
    },
  );
  const uuid = response?.data?.entities[0]?.uuid;
  return uuid;
};

//--generate agora rtc token--//
export const generateRTCToken = (data) => {
  const { channelName, userId, role = "publisher" } = data;
  const privilegeExpiredTs = 3600; // Token expiration in seconds
  const convertedUserId = userId.toString();

  const roleType =
    role === "publisher"
      ? agoraToken.RtcRole.PUBLISHER
      : agoraToken.RtcRole.SUBSCRIBER;

  const rtcToken = agoraToken.RtcTokenBuilder.buildTokenWithUserAccount(
    process.env.APP_ID,
    process.env.APP_CERTIFICATE,
    channelName,
    convertedUserId,
    roleType,
    privilegeExpiredTs,
  );
  return { rtcToken, userId: convertedUserId };
};

//--generate agora channel name--//
export const generateAgoraChannelName = (data) => {
  const { userId, doctorId } = data;
  const channelName = `${userId}_${doctorId}_${Date.now()}`;
  return channelName;
};
