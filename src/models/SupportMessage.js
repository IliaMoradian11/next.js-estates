import { model, models, Schema } from "mongoose";

const SupportMessageSchema = new Schema({
  sender: {
    type: Schema.Types.ObjectId,
    required: true,
  },
  supportAgent: {
    type: Schema.Types.ObjectId,
    required: true,
  },
  text: {
    type: String,
    required: true,
    trim: true,
  },
  createdAt: {
    type: Date,
    default: () => Date.now(),
    immutable: true,
  },
});

const SupportMessage =
  models.SupportMessage || model("SupportMessage", SupportMessageSchema);

export default SupportMessage;
