const dealsModel = require("../models/deals.model");

// POST API
const createDeal = async (req, res) => {
    const { dealTitle, dealDescription, dealMembers, dealStatus } = req.body;

    try {
        if (!dealTitle || !dealDescription || !dealMembers || !dealStatus) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const newDeal = new dealsModel({ dealTitle, dealDescription, dealMembers, dealStatus });
        await newDeal.save();
        res.status(201).json({ message: "Deal Created", newDeal });
    } catch (err) {
        res.status(500).json({ err: err.message });
    }
}

// GET API
const getDeals = async (req, res) => {
    try {
        const deals = await dealsModel.find();
        res.status(200).json(deals);
    } catch (err) {
        res.status(500).json({ err: err.message });
    }
}

// PUT API
const updateDeals = async (req, res) => {
    const { id } = req.params;

    try {
        const updatedDeals = await dealsModel.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json({ message: "Deal Updated" });
    } catch (err) {
        res.status(500).json({ err: err.message });
    }
}

// DELETE API
const deleteDeals = async (req, res) => {
    const { id } = req.params;

    try {
        await dealsModel.findByIdAndDelete(id);
        res.status(200).json({ message: "Deal Deleted" });
    } catch (err) {
        res.status(500).json({ err: err.message });
    }
}

module.exports = { createDeal, getDeals, updateDeals, deleteDeals };