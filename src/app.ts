import express from "express";
import myListRoutes from "./routes/myListRoutes";
import { mockAuth } from "./middleware/mockAuth";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(express.json());

// Mock auth (for assignment)
app.use(mockAuth);

// My List routes
app.use("/my-list", myListRoutes);

// Error handler
app.use(errorHandler);

export default app;
