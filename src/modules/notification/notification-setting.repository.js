import NotificationSettingModel from "./notification-setting.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class NotificationSettingRepository extends BaseRepository {
  constructor() {
    super(NotificationSettingModel);
  }

  async createNotificationSetting(data) {
    return await this.create(data);
  }

  async findAndUpdateNotificationSetting({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateNotificationSetting({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findNotificationSetting({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findNotificationSettingById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async NotificationSettingExists({ filter }) {
    return await this.exists({ filter });
  }

  async notificationAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }

  async updateManyNotificationSettings({ filter, data }) {
    return await this.updateMany({ filter, data });
  }
}

export const notificationSettingRepository =
  new NotificationSettingRepository();
