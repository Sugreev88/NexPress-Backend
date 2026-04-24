import TripModel from "./trip.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class TripRepository extends BaseRepository {
  constructor() {
    super(TripModel);
  }

  async createTrip(data) {
    return await this.create(data);
  }

  async findTrips({ filter = {}, projection = {}, options = { lean: true } }) {
    return await this.find({ filter, projection, options });
  }

  async findAndUpdateTrip({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateTrip({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findTrip({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findTripById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async tripExists({ filter }) {
    return await this.exists({ filter });
  }

  async findByIdAndUpdateTrip({ id, data, options }) {
    return await this.findByIdAndUpdate({ id, data, options });
  }

  async tripAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }
}

export const tripRepository = new TripRepository();
