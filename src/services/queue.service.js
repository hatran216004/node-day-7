const queueModelModel = require('@/models/queue.model');

class QueueService {
  async push(job) {
    const { type, payload } = job;
    await queueModelModel.create(type, JSON.stringify(payload));
  }
}

module.exports = new QueueService();
