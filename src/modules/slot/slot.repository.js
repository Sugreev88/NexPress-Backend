import SlotModel from "./slot.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class SlotRepository extends BaseRepository {
  constructor() {
    super(SlotModel);
  }

  async insertManySlot({ data }) {
    return await this.insertMany({ data });
  }

  async createSlot(data) {
    return await this.create(data);
  }

  async findAndUpdateSlot({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateSlot({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findSlot({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findSlotById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async SlotExists({ filter }) {
    return await this.exists({ filter });
  }

  async slotAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }

  async updateManySlots({ filter, data }) {
    return await this.updateMany({ filter, data });
  }
}

export const slotRepository = new SlotRepository();
