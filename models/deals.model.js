const mongoose = require("mongoose");

const dealsSchema = mongoose.Schema({
    dealTitle: {
        type: String,
        required: true
    },
    dealDescription: {
        type: String,
        required: true
    },
    dealMembers: {
        type: Number,
        required: true
    },
    dealStatus: {
        type: Boolean,
        required: true
    }
});

const Deals = new mongoose.model("deals", dealsSchema);
module.exports = Deals;