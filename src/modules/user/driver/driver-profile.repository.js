import DriverProfileModel from "./driver-profile.model.js";
import { BaseRepository } from "../../../repositories/base.repository.js";

export class DriverRepository extends BaseRepository {
  constructor() {
    super(DriverProfileModel);
  }

  async createDriverProfile(data) {
    return await this.create(data);
  }

  async findDriverProfiles({
    filter = {},
    projection = {},
    options = { lean: true },
  }) {
    return await this.find({ filter, projection, options });
  }

  async findAndUpdateDriverProfile({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateDriverProfile({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findDriverProfile({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findDriverProfileById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async DriverProfileExists({ filter }) {
    return await this.exists({ filter });
  }

  async DriverProfileAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }
}

export const driverProfileRepository = new DriverRepository();
