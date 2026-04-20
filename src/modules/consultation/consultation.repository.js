import ConsultationModel from "./consultation.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class ConsultationRepository extends BaseRepository {
  constructor() {
    super(ConsultationModel);
  }

  async insertManyConsultation({ data }) {
    return await this.insertMany({ data });
  }

  async createConsultation(data) {
    return await this.create(data);
  }

  async findAndUpdateConsultation({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateConsultation({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findConsultation({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findConsultations({ filter, projection = {}, options = {} }) {
    return await this.find({ filter, projection, options });
  }

  async findConsultationById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async ConsultationExists({ filter }) {
    return await this.exists({ filter });
  }

  async consultationAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }

  async updateManyConsultations({ filter, data }) {
    return await this.updateMany({ filter, data });
  }
}

export const consultationRepository = new ConsultationRepository();
