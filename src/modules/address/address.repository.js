import AddressModel from "./address.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class AddressRepository extends BaseRepository {
  constructor() {
    super(AddressModel);
  }

  async createAddress(data) {
    return await this.create(data);
  }

  async findInventories({
    filter = {},
    projection = {},
    options = { lean: true },
  }) {
    return await this.find({ filter, projection, options });
  }

  async findAndUpdateAddress({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateAddress({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findAddress({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findAddressById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async AddressExists({ filter }) {
    return await this.exists({ filter });
  }

  async AddressAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }
}

export const addressRepository = new AddressRepository();
