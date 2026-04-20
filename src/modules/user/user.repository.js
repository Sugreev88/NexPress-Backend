import UserModel from "../user/user.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class UserRepository extends BaseRepository {
  constructor() {
    super(UserModel);
  }

  async createUser(data) {
    return await this.create(data);
  }

  async findUsers({ filter = {}, projection = {}, options = { lean: true } }) {
    return await this.find({ filter, projection, options });
  }

  async findAndUpdateUser({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateUser({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findUser({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findUserById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async userExists({ filter }) {
    return await this.exists({ filter });
  }

  async userAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }

  async distinctUser({ field, match }) {
    return await this.distinct({ field, match });
  }
}

export const userRepository = new UserRepository();
