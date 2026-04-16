import NotificationModel from "./notification.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class NotificationRepository extends BaseRepository {
  constructor() {
    super(NotificationModel);
  }

  async insertManyNotification({ data }) {
    return await this.insertMany({ data });
  }

  async createNotification(data) {
    return await this.create(data);
  }

  async findAndUpdateNotification({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateNotification({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findNotification({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findNotificationById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async NotificationExists({ filter }) {
    return await this.exists({ filter });
  }

  async notificationAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }

  async updateManyNotifications({ filter, data }) {
    return await this.updateMany({ filter, data });
  }
}

export const notificationRepository = new NotificationRepository();
