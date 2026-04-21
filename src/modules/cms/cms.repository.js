import CmsModel from "./cms.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class CmsRepository extends BaseRepository {
  constructor() {
    super(CmsModel);
  }

  async createCms(data) {
    return await this.create(data);
  }

  async findManyCms({
    filter = {},
    projection = {},
    options = { lean: true },
  }) {
    return await this.find({ filter, projection, options });
  }

  async findAndUpdateCms({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateCms({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findCms({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findCmsById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async CmsExists({ filter }) {
    return await this.exists({ filter });
  }

  async CmsAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }
}

export const cmsRepository = new CmsRepository();
