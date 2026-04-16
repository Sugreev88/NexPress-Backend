import InventoryModel from "./inventory.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class InventoryRepository extends BaseRepository {
  constructor() {
    super(InventoryModel);
  }

  async createInventory(data) {
    return await this.create(data);
  }

  async findInventories({
    filter = {},
    projection = {},
    options = { lean: true },
  }) {
    return await this.find({ filter, projection, options });
  }

  async findAndUpdateInventory({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateInventory({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findInventory({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findInventoryById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async InventoryExists({ filter }) {
    return await this.exists({ filter });
  }

  async InventoryAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }
}

export const inventoryRepository = new InventoryRepository();
