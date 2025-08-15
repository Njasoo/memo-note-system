const express = require("express");
const router = express.Router();
const memoController = require("./../controllers/memo.controller");

router.get("/", memoController.get);
router.post("/", memoController.post);
router.put("/", memoController.put);
router.delete("/", memoController.delete);
router.get("/getMemoById", memoController.getMemoById);

module.exports = router