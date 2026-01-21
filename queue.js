require('dotenv').config();
require('module-alias/register');

require('./src/config/database');

const tasks = require('./src/tasks');
const constants = require('./src/config/constants');
const queueModel = require('./src/models/queue.model');
const sleep = require('./src/utils/sleep');

(async () => {
  while (true) {
    const pendingJob = await queueModel.findOnePending();
    if (pendingJob) {
      const type = pendingJob.type;
      const payload = JSON.parse(pendingJob.payload);

      try {
        console.log(`Job: "${type}" is processing...`);
        await queueModel.updateStatus(
          pendingJob.id,
          constants.QUEUE_STATUS.INPROGRESS
        );

        const handler = tasks[type];
        if (!handler) {
          throw new Error(`No task to process: "${type}"`);
        }

        await handler(payload);

        await queueModel.updateStatus(
          pendingJob.id,
          constants.QUEUE_STATUS.COMPLETED
        );

        console.log(`Job: "${type}" is processed`);
      } catch (error) {
        console.log({ error });

        await queueModel.updateStatus(
          pendingJob.id,
          constants.QUEUE_STATUS.FAILED
        );
      }
    }

    await sleep(1000);
  }
})();
