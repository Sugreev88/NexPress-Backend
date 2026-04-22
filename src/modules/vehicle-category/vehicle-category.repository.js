import VehicleCategoryModel from "./vehicle-category.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class VehicleCategoryRepository extends BaseRepository {
  constructor() {
    super(VehicleCategoryModel);
  }

  async createVehicleCategory(data) {
    return await this.create(data);
  }

  async findInventories({
    filter = {},
    projection = {},
    options = { lean: true },
  }) {
    return await this.find({ filter, projection, options });
  }

  async findAndUpdateVehicleCategory({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateVehicleCategory({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findVehicleCategory({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findVehicleCategoryById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async VehicleCategoryExists({ filter }) {
    return await this.exists({ filter });
  }

  async VehicleCategoryAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }
}

export const vehicleCategoryRepository = new VehicleCategoryRepository();
