const mongoose = require("mongoose");

const OrderSchema = mongoose.Schema({
    name : String,
    qyt : Number,
    price : Number,
    mode : String
})

module.exports = OrderSchema;