export class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async insertOne({ data, session }) {
    const options = session ? { session } : {};

    const doc = new this.model(data);

    // 👇 apply defaults manually
    const plainDoc = doc.toObject();

    const result = await this.model.collection.insertOne(plainDoc, options);

    return {
      ...plainDoc,
      _id: result.insertedId,
    };
  }

  async create(data) {
    return await this.model.create(data);
  }

  async findById({ id, projection = {}, options = {} }) {
    let query = this.model.findById(id, projection, options);

    if (options.lean) query = query.lean();

    return await query;
  }

  async findOne({ filter = {}, projection = {}, options = { lean: true } }) {
    let query = this.model.findOne(filter, projection, options);
    if (options.lean) query = query.lean();
    return await query;
  }

  async find({ filter = {}, projection = {}, options = {} }) {
    return await this.model.find(filter, projection, options);
  }

  async updateById(id, data, options = { new: true }) {
    return await this.model.findByIdAndUpdate(id, data, options);
  }

  async findOneAndUpdate({ filter, data, options = {} }) {
    return await this.model.findOneAndUpdate(filter, data, options);
  }

  async updateOne({ filter, data, options = {} }) {
    return await this.model.updateOne(filter, data, options);
  }

  async updateMany({ filter, data, session }) {
    const options = {};
    if (session) {
      options.session = session;
    }
    return await this.model.updateMany(filter, data, options);
  }

  async deleteById(id) {
    return await this.model.findByIdAndDelete(id);
  }

  async deleteOne(filter) {
    return await this.model.deleteOne(filter);
  }

  async count(filter = {}) {
    return await this.model.countDocuments(filter);
  }

  async exists({ filter = {} }) {
    return await this.model.countDocuments(filter);
  }

  async insertMany({ data, session }) {
    const options = {};
    if (session) {
      options.session = session;
    }
    return await this.model.insertMany(data, options);
  }

  async aggregate({ pipeline = [] }) {
    let query = this.model.aggregate(pipeline);
    return await query;
  }

  async distinct({ field, match = {} }) {
    return await this.model.distinct(field, match);
  }

  async findByIdAndUpdate({ id, data, options = {} }) {
    return await this.model.findByIdAndUpdate(id, data, options);
  }
}
