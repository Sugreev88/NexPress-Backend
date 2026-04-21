import FaqModel from "./faq.model.js";
import { BaseRepository } from "../../../repositories/base.repository.js";

export class FaqRepository extends BaseRepository {
  constructor() {
    super(FaqModel);
  }

  async createFaq(data) {
    return await this.create(data);
  }

  async findManyFaq({
    filter = {},
    projection = {},
    options = { lean: true },
  }) {
    return await this.find({ filter, projection, options });
  }

  async findAndUpdateFaq({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateFaq({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findFaq({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findFaqById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async faqExists({ filter }) {
    return await this.exists({ filter });
  }

  async faqCounts(filter) {
    return await this.count(filter);
  }

  async faqAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }
}

export const faqRepository = new FaqRepository();
