import PharmacyModel from "./pharmacy-profile.model.js";
import { BaseRepository } from "../../../repositories/base.repository.js";

export class PharmacyRepository extends BaseRepository {
  constructor() {
    super(PharmacyModel);
  }

  async createPharmacy(data) {
    return await this.create(data);
  }

  async findPharmacys({
    filter = {},
    projection = {},
    options = { lean: true },
  }) {
    return await this.find({ filter, projection, options });
  }

  async findAndUpdatePharmacy({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updatePharmacy({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findPharmacy({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findPharmacyById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async PharmacyExists({ filter }) {
    return await this.exists({ filter });
  }

  async PharmacyAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }
}

export const pharmacyRepository = new PharmacyRepository();
