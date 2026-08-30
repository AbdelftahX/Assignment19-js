import { Router } from "express";
import * as postController from "../controllers/post.controller";
import { validate } from "../validations/validate.middleware";
import {
  createPostSchema,
  reactToPostSchema,
} from "../validations/post.validation";

const router = Router();

router.post("/", validate(createPostSchema), postController.createPost);

router.get("/feed", postController.getNewsFeed);

router.post(
  "/:postId/react",
  validate(reactToPostSchema),
  postController.reactToPost,
);

export default router;
