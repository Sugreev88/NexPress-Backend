import ContactSupportModel from "./contact-support.model.js";
import { BaseRepository } from "../../../repositories/base.repository.js";

export class ContactSupportRepository extends BaseRepository {
  constructor() {
    super(ContactSupportModel);
  }

  async createContactSupport(data) {
    return await this.create(data);
  }

  async findManyContactSupport({
    filter = {},
    projection = {},
    options = { lean: true },
  }) {
    return await this.find({ filter, projection, options });
  }

  async findAndUpdateContactSupport({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateContactSupport({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findContactSupport({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findContactSupportById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async contactSupportExists({ filter }) {
    return await this.exists({ filter });
  }

  async contactSupportCounts(filter) {
    return await this.count(filter);
  }

  async contactSupportAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }
}

export const contactSupportRepository = new ContactSupportRepository();
