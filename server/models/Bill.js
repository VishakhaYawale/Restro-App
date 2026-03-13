const mongoose = require("mongoose")

const billSchema = new mongoose.Schema({
    items: Array,
    total: Number,
    createdBy: String
}, { timestamps: true })

module.exports = mongoose.model("Bill", billSchema)