import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import { connectDB } from "../config/db";
import { Movie } from "../models/Movie";
import { TVShow } from "../models/TVShow";
import { User } from "../models/User";
import { MyList } from "../models/MyList";
import { Genre } from "../models/types";

const demoMovies: Array<{
  title: string;
  description: string;
  genres: Genre[];
  releaseDate: Date;
  director: string;
  actors: string[];
}> = [
  {
    title: "Galactic Frontier",
    description: "A crew ventures beyond known space to make first contact.",
    genres: ["SciFi", "Action"],
    releaseDate: new Date("2022-05-20"),
    director: "Ava Sterling",
    actors: ["Liam West", "Nora Chen", "Elias Stone"],
  },
  {
    title: "Hearts in Paris",
    description: "Two strangers find love while chasing their dreams.",
    genres: ["Romance", "Drama"],
    releaseDate: new Date("2021-02-14"),
    director: "Camille Laurent",
    actors: ["Amelia Brooks", "Julien Martel"],
  },
];

const demoTVShows: Array<{
  title: string;
  description: string;
  genres: Genre[];
  episodes: Array<{
    episodeNumber: number;
    seasonNumber: number;
    releaseDate: Date;
    director: string;
    actors: string[];
  }>;
}> = [
  {
    title: "Shadow Realm",
    description: "Investigators uncover mysteries between worlds.",
    genres: ["Fantasy", "Horror"],
    episodes: [
      {
        episodeNumber: 1,
        seasonNumber: 1,
        releaseDate: new Date("2023-10-01"),
        director: "Jonas Hale",
        actors: ["Priya Das", "Owen Lake"],
      },
      {
        episodeNumber: 2,
        seasonNumber: 1,
        releaseDate: new Date("2023-10-08"),
        director: "Jonas Hale",
        actors: ["Priya Das", "Owen Lake", "Mara Voss"],
      },
    ],
  },
];

const demoUser = {
  username: "demo-user",
  preferences: {
    favoriteGenres: ["SciFi", "Action", "Fantasy"] as Genre[],
    dislikedGenres: ["Horror"] as Genre[],
  },
  watchHistory: [
    {
      contentId: "movie:Galactic Frontier",
      watchedOn: new Date("2024-01-05"),
      rating: 5,
    },
    {
      contentId: "tv:Shadow Realm:S1E1",
      watchedOn: new Date("2024-02-10"),
      rating: 4,
    },
  ],
};

async function seed() {
  await connectDB();

  // Movies
  const movieDocs = [];
  for (const movie of demoMovies) {
    const doc = await Movie.findOneAndUpdate(
      { title: movie.title },
      movie,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    movieDocs.push(doc);
  }

  // TV Shows
  const tvShowDocs = [];
  for (const show of demoTVShows) {
    const doc = await TVShow.findOneAndUpdate(
      { title: show.title },
      show,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    tvShowDocs.push(doc);
  }

  // User
  const userDoc = await User.findOneAndUpdate(
    { username: demoUser.username },
    demoUser,
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  // MyList for the user with content ids referencing created docs
  const firstMovieId = movieDocs[0]?._id?.toString() ?? "";
  const firstShowId = tvShowDocs[0]?._id?.toString() ?? "";

  await MyList.findOneAndUpdate(
    { userId: userDoc.id },
    {
      userId: userDoc.id,
      items: [
        { contentId: firstMovieId, contentType: "movie", addedAt: new Date() },
        { contentId: firstShowId, contentType: "tvshow", addedAt: new Date() },
      ].filter((item) => item.contentId),
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  console.log("Demo data seeded.");
}

seed()
  .then(() => mongoose.connection.close())
  .catch((err) => {
    console.error(err);
    mongoose.connection.close();
    process.exit(1);
  });

