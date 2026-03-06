import mongoose from "mongoose";
const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },
    workers: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "user",
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["planning", "active", "completed"],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);
projectSchema.virtual("expenses", {
  ref: "expense",
  type: [mongoose.Schema.Types.ObjectId],
  localField: "_id",
  foreignField: "project",
});
export default mongoose.model("project", projectSchema);
