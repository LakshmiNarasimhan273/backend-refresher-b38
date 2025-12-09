const express = require("express");
const { createDeal, getDeals, updateDeals, deleteDeals } = require("../controllers/deals.controller");
const router = express.Router();

// http://localhost:8080/deals/create-deal
router.post("/create-deal", createDeal);

// http://localhost:8080/deals
router.get("/", getDeals);

// http://localhost:8081/deals/<deal-id>
router.put("/:id", updateDeals);

// http://localhost:8081/deals/<deal-id>
router.delete("/:id", deleteDeals);

module.exports = router;