import { Worker } from "bullmq";
import { QUEUES } from "../../constants/index.js";
import { sendRequestToNearbyDrivers } from "../../modules/trip/trip.service.js";
import { redis } from "../redis/redis.js";

//--BullMQ worker to send trip request to nearby drivers--//
new Worker(
  QUEUES.SEND_REQUEST_TO_NEARBY_DRIVERS_QUEUE,
  async (job) => {
    console.log("searching nearby drivers");
    const payload = job.data;
    await sendRequestToNearbyDrivers(payload);
    console.log("nearby drivers saerching ends");
  },
  { connection: redis },
);
