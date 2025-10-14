const mongoose = require("mongoose");

mongoose.Promise = global.Promise;

const db = {};
db.mongoose = mongoose;
db.role = require("./role");
db.book = require("./book");

module.exports = db;