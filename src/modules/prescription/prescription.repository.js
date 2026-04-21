import PrescriptionModel from "./prescription.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class PrescriptionRepository extends BaseRepository {
  constructor() {
    super(PrescriptionModel);
  }

  async insertManyPrescription({ data }) {
    return await this.insertMany({ data });
  }

  async createPrescription(data) {
    return await this.create(data);
  }

  async findAndUpdatePrescription({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updatePrescription({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findPrescription({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findPrescriptions({ filter, projection = {}, options = {} }) {
    return await this.find({ filter, projection, options });
  }

  async findPrescriptionById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async PrescriptionExists({ filter }) {
    return await this.exists({ filter });
  }

  async prescriptionAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }

  async updateManyPrescriptions({ filter, data }) {
    return await this.updateMany({ filter, data });
  }
}

export const prescriptionRepository = new PrescriptionRepository();
