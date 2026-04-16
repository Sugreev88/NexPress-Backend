import DoctorProfileModel from "./doctor-profile.model.js";
import { BaseRepository } from "../../../repositories/base.repository.js";

export class DoctorProfileRepository extends BaseRepository {
  constructor() {
    super(DoctorProfileModel);
  }

  async createDoctorProfile(data) {
    return await this.create(data);
  }

  async findDoctorProfiles({
    filter = {},
    projection = {},
    options = { lean: true },
  }) {
    return await this.find({ filter, projection, options });
  }

  async findAndUpdateDoctorProfile({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateDoctorProfile({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findDoctorProfile({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findDoctorProfileById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async DoctorProfileExists({ filter }) {
    return await this.exists({ filter });
  }

  async DoctorProfileAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }
}

export const doctorProfileRepository = new DoctorProfileRepository();
