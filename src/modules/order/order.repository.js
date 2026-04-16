import OrderModel from "./order.model.js";
import { BaseRepository } from "../../repositories/base.repository.js";

export class OrderRepository extends BaseRepository {
  constructor() {
    super(OrderModel);
  }

  async createOrder(data) {
    return await this.create(data);
  }

  async findAndUpdateOrder({ filter, data, options = {} }) {
    return await this.findOneAndUpdate({ filter, data, options });
  }

  async updateOrder({ filter, data, options = {} }) {
    return await this.updateOne({ filter, data, options });
  }

  async findOrder({ filter, projection = {}, options = {} }) {
    return await this.findOne({ filter, projection, options });
  }

  async findOrderById({ id, projection = {}, options = {} }) {
    return await this.findById({ id, projection, options });
  }

  async OrderExists({ filter }) {
    return await this.exists({ filter });
  }

  async OrderAggregation({ pipeline }) {
    return await this.aggregate({ pipeline });
  }
}

export const orderRepository = new OrderRepository();
