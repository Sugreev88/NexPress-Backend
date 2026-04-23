import { Queue } from "bullmq";
import { redis } from "../redis/redis.js";
import {
  END_MEETING_QUEUE,
  NO_SHOW_QUEUE,
  PROCESS_REFERRAL_QUEUE,
} from "../global/variables.js";

//--create a no show queue--//
export const noShowQueue = new Queue(NO_SHOW_QUEUE, {
  connection: redis,
});

//--create a end meeting queue--//
export const endMeetingQueue = new Queue(END_MEETING_QUEUE, {
  connection: redis,
});

//--process referral queue--//
export const processReferralQueue = new Queue(PROCESS_REFERRAL_QUEUE, {
  connection: redis,
});
