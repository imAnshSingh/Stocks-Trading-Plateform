const mongoose = require("mongoose");
const holdingSchema = require("../schema/HoldingSchema");

const holdingsModel = mongoose.model("holding", holdingSchema);

module.exports = holdingsModel;