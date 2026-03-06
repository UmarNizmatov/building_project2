import mongoose from "mongoose";
const expenseSchema = mongoose.Schema({
  project: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "project",
  },
  title: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ["materials", "labor", "equipment", "other"],
  },
});
export default mongoose.model("expense", expenseSchema);
