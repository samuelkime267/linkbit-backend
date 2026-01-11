import mongoose from "mongoose";

const counterSchema = new mongoose.Schema({
  seq: {
    type: Number,
    required: true,
  },
  _id: {
    type: String,
    required: true,
  },
});

const Counter = mongoose.model("Counter", counterSchema);

export default Counter;
