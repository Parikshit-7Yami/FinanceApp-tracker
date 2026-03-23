import mongoose from "mongoose";

const FinancialRecordSchema = new mongoose.Schema({
 
  userId: { type: String, required: true, default: "test-user" },
  date: { type: Date, required: true, default: Date.now },

  
  description: { type: String, required: true },
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  paymentMethod: { type: String, required: true },
});

const FinancialRecord = mongoose.model("FinancialRecord", FinancialRecordSchema);

export default FinancialRecord;

