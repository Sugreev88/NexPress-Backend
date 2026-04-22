import FareRulesModel from "./fare-rules.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class FareRulesRepository extends BaseRepository {
  constructor() {
    super(FareRulesModel);
  }

  async createFareRules(data) {
    return await this.create(data);
  }

  async findInventories({
    filter = {},
    projection = {},
    options = { lean: true },
  }) {
    return await this.find({ filter, projection, options });
  }

  async findAndUpdateFareRules({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateFareRules({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findFareRules({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findFareRulesById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async FareRulesExists({ filter }) {
    return await this.exists({ filter });
  }

  async FareRulesAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }
}

export const fareRulesRepository = new FareRulesRepository();
