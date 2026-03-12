import { Schema, model, Document, Model, models } from "mongoose";

// define interface for Message document
export interface IMessage extends Document {
  content: string;
  createdAt: Date;
}

// create schema
const MessageSchema = new Schema<IMessage>({
  content: { type: String, required: true },
  createdAt: { type: Date, required: true, default: Date.now },
});

// create model
export const MessageModel: Model<IMessage> =
  models.Message || model<IMessage>("Message", MessageSchema);

// define interface for User document
export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  verifyCode: string;
  verifyCodeExpires: Date;
  isVerified: boolean;
  isAcceptingMessages: boolean;
  messages: IMessage[];
}

// create schema
const UserSchema = new Schema<IUser>({
  username: {
    type: String,
    required: [true, "Username is required"],
    trim: true,
    unique: true,
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
  },
  verifyCode: { type: String, required: [true, "Verify code is required"] },
  verifyCodeExpires: {
    type: Date,
    required: [true, "Verify code expiry is required"],
  },
  isVerified: { type: Boolean, default: false },
  isAcceptingMessages: { type: Boolean, default: true },
  messages: { type: [MessageSchema], default: [] },
});

// create model
export const UserModel: Model<IUser> =
  models.User || model<IUser>("User", UserSchema);
