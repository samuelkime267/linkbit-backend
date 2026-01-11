import mongoose, { InferSchemaType, Types } from "mongoose";
import { Document } from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
});

export type UserType = InferSchemaType<typeof userSchema>;

const User = mongoose.model("User", userSchema);

export default User;

export type UserDocument = Document<unknown, any, UserType> &
  UserType & { _id: Types.ObjectId };
