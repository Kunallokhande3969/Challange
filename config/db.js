const mongoose = require("mongoose");
async function Database() {
  await mongoose.connect("mongodb://localhost:27017/mydatabase");
  console.log("mongodb connected");
}

Database();
module.exports = mongoose.connection;
