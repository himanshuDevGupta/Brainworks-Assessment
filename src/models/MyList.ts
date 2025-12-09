import mongoose, { Document, Schema } from "mongoose";

export type ContentType = "movie" | "tvshow";

export interface IMyListItem {
  contentId: string;
  contentType: ContentType;
  addedAt: Date;
}

export interface IMyList extends Document {
  userId: string;
  items: IMyListItem[];
}

const myListItemSchema = new Schema<IMyListItem>({
  contentId: { type: String, required: true },
  contentType: { type: String, enum: ["movie", "tvshow"], required: true },
  addedAt: { type: Date, default: Date.now },
});

const myListSchema = new Schema<IMyList>({
  userId: { type: String, required: true, unique: true, index: true },
  items: {
    type: [myListItemSchema],
    default: [],
  },
});

// Optional: compound index for fast searches
myListSchema.index({ userId: 1 });

export const MyList = mongoose.model<IMyList>("MyList", myListSchema);
