import { Queue } from "bullmq";
import { redis } from "../redis/redis.js";
import { QUEUES } from "../../constants/index.js";

//--send request to nearby drivers queue--//
export const sendRequestToNearbyDriversQueue = new Queue(
  QUEUES.SEND_REQUEST_TO_NEARBY_DRIVERS_QUEUE,
  {
    connection: redis,
  },
);
