const { randomUUID } = require('crypto');

const strings = {
  createRandomString() {
    return randomUUID();
  }
};

module.exports = strings;
