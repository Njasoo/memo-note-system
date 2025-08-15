const express = require("express");
const router = express.Router();
const NoteBookController = require("./../controllers/notebook.controller");

router.post("/", NoteBookController.addbook);
router.get("/", NoteBookController.get);
router.delete("/", NoteBookController.deleteBook);
router.put("/", NoteBookController.change);
router.get("/searchByUserId",NoteBookController.searchByUserId)

module.exports = router;