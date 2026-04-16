import CartModel from "./Cart.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class CartRepository extends BaseRepository {
  constructor() {
    super(CartModel);
  }

  async createCart(data) {
    return await this.create(data);
  }

  async findAndUpdateCart({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateCart({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findCart({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findCartById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async CartExists({ filter }) {
    return await this.exists({ filter });
  }

  async deleteCart({ filter }) {
    return await this.deleteOne(filter);
  }

  async CartAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }
}

export const cartRepository = new CartRepository();
