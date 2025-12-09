import mongoose, { Document, Schema } from "mongoose";
import { Genre } from "./types";

interface IEpisode {
  episodeNumber: number;
  seasonNumber: number;
  releaseDate: Date;
  director: string;
  actors: string[];
}

export interface ITVShow extends Document {
  title: string;
  description: string;
  genres: Genre[];
  episodes: IEpisode[];
}

const episodeSchema = new Schema<IEpisode>({
  episodeNumber: { type: Number, required: true },
  seasonNumber: { type: Number, required: true },
  releaseDate: { type: Date, required: true },
  director: { type: String, required: true },
  actors: [{ type: String, required: true }],
});

const tvShowSchema = new Schema<ITVShow>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  genres: [{ type: String, required: true }],
  episodes: [episodeSchema],
});

export const TVShow = mongoose.model<ITVShow>("TVShow", tvShowSchema);
