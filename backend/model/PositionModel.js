const mongoose = require("mongoose");
const postionSchema = require("../schema/PositionSchema");

const positionModel = mongoose.model("position", postionSchema);
module.exports = positionModel;
