import { Router } from "express";
import {
  addToMyList,
  removeFromMyList,
  listMyItems,
} from "../controllers/myListController";

const router = Router();

/**
 * POST /my-list
 * body: { contentId: string, contentType: "movie" | "tvshow" }
 */
router.post("/", addToMyList);

/**
 * DELETE /my-list/:listId
 * Removes the entire list document by its _id
 */
router.delete("/:listId", removeFromMyList);

/**
 * GET /my-list?page=1&limit=20
 */
router.get("/", listMyItems);

export default router;
