import BankModel from "./bank.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class BankRepository extends BaseRepository {
  constructor() {
    super(BankModel);
  }

  async createBank(data) {
    return await this.create(data);
  }

  async findInventories({
    filter = {},
    projection = {},
    options = { lean: true },
  }) {
    return await this.find({ filter, projection, options });
  }

  async findAndUpdateBank({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateBank({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findBank({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findBankById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async BankExists({ filter }) {
    return await this.exists({ filter });
  }

  async BankAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }
}

export const bankRepository = new BankRepository();
