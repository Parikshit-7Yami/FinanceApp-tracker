import express from "express";
import FinancialRecordModel from "../schema/financial-schema.js"; 

const router = express.Router();


router.get("/getAllByUserID/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;
    const records = await FinancialRecordModel.find({ userId: userId });

    if (records.length === 0) {
      return res.status(404).send("No records found for the user.");
    }

    res.status(200).send(records);
  } catch (err) {
    console.error("Error in GET /getAllByUserID:", err.message);
    res.status(500).send(err);
  }
});


router.post("/", async (req, res) => {
  try {
    const newRecordBody = req.body;
    const newRecord = new FinancialRecordModel(newRecordBody);
    const savedRecord = await newRecord.save();

    res.status(200).send(savedRecord);
  } catch (err) {
    console.error("Error in POST /financial-records:", err.message);
    res.status(500).send(err);
  }
});


router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const newRecordBody = req.body;
    const record = await FinancialRecordModel.findByIdAndUpdate(id, newRecordBody, { new: true });

    if (!record) {
      return res.status(404).send("Record not found");
    }

    res.status(200).send(record);
  } catch (err) {
    console.error("Error in PUT /financial-records/:id:", err.message);
    res.status(500).send(err);
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const record = await FinancialRecordModel.findByIdAndDelete(id);

    if (!record) {
      return res.status(404).send("Record not found");
    }

    res.status(200).send(record);
  } catch (err) {
    console.error("Error in DELETE /financial-records/:id:", err.message);
    res.status(500).send(err);
  }
});

export default router;
