const values = new Map();
const storage = {
  set: jest.fn((key, value) => values.set(key, value)),
  getString: jest.fn((key) => values.get(key)),
  remove: jest.fn((key) => values.delete(key)),
};

module.exports = {
  createMMKV: jest.fn(() => storage),
};
