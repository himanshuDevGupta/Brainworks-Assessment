import { Request, Response, NextFunction } from "express";
import { MyList } from "../models/MyList";

export const addToMyList = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user.id as string;
    const { contentId, contentType } = req.body;

    if (!contentId || !contentType) {
      return res.status(400).json({ error: "contentId and contentType are required" });
    }

    // Upsert user list and avoid duplicates
    const myList = await MyList.findOne({ userId });

    if (!myList) {
      const newList = await MyList.create({
        userId,
        items: [{ contentId, contentType, addedAt: new Date() }],
      });
      return res.status(201).json(newList);
    }

    const exists = myList.items.some(
      (item) => item.contentId === contentId && item.contentType === contentType
    );

    if (exists) {
      return res.status(200).json({ message: "Item already in list" });
    }

    myList.items.push({
      contentId,
      contentType,
      addedAt: new Date(),
    });

    await myList.save();
    return res.status(201).json(myList);
  } catch (err) {
    next(err);
  }
};

export const removeFromMyList = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user.id as string;
    const { listId } = req.params;

    if (!listId) {
      return res.status(400).json({ error: "listId is required" });
    }

    // Delete the whole list document for this user by its _id
    const deleted = await MyList.findOneAndDelete({ _id: listId, userId });

    if (!deleted) {
      return res.status(404).json({ error: "List not found" });
    }

    return res.status(200).json({ message: "List removed successfully" });
  } catch (err) {
    next(err);
  }
};

export const listMyItems = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user.id as string;

    const page = parseInt(req.query.page as string, 10) || 1;
    const limit = parseInt(req.query.limit as string, 10) || 20;
    const skip = (page - 1) * limit;

    const myList = await MyList.findOne({ userId }).lean();

    if (!myList) {
      return res.status(200).json({
        items: [],
        page,
        limit,
        total: 0,
      });
    }

    // For high performance, slice in memory. For very large lists, you can use aggregation.
    const total = myList.items.length;
    const paginatedItems = myList.items
      .sort((a, b) => b.addedAt.getTime() - a.addedAt.getTime())
      .slice(skip, skip + limit);

    return res.status(200).json({
      items: paginatedItems,
      page,
      limit,
      total,
    });
  } catch (err) {
    next(err);
  }
};
