import mongoose, { Document, Schema } from "mongoose";
import { Genre } from "./types";

export interface IUser extends Document {
  username: string;
  preferences: {
    favoriteGenres: Genre[];
    dislikedGenres: Genre[];
  };
  watchHistory: Array<{
    contentId: string;
    watchedOn: Date;
    rating?: number;
  }>;
}

const userSchema = new Schema<IUser>({
  username: { type: String, required: true, unique: true },
  preferences: {
    favoriteGenres: [{ type: String }],
    dislikedGenres: [{ type: String }],
  },
  watchHistory: [
    {
      contentId: { type: String, required: true },
      watchedOn: { type: Date, required: true },
      rating: { type: Number },
    },
  ],
});

export const User = mongoose.model<IUser>("User", userSchema);
