import { model, models, Schema } from "mongoose";

const SupportMessageSchema = new Schema({
  user: {
    type: String,
    required: true,
  },
  supportAgent: {
    type: Schema.Types.ObjectId,
  },
  type: {},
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
