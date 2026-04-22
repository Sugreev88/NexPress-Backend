import VehicleSubCategoryModel from "./vehicle-sub-category.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class VehicleSubCategoryRepository extends BaseRepository {
  constructor() {
    super(VehicleSubCategoryModel);
  }

  async createVehicleSubCategory(data) {
    return await this.create(data);
  }

  async findInventories({
    filter = {},
    projection = {},
    options = { lean: true },
  }) {
    return await this.find({ filter, projection, options });
  }

  async findAndUpdateVehicleSubCategory({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateVehicleSubCategory({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findVehicleSubCategory({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findVehicleSubCategoryById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async VehicleSubCategoryExists({ filter }) {
    return await this.exists({ filter });
  }

  async VehicleSubCategoryAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }
}

export const vehicleSubCategoryRepository = new VehicleSubCategoryRepository();
