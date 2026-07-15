import { Router, type IRouter } from "express";
import healthRouter from "./health";
import adminRouter from "./admin";
import storageRouter from "./storage";
import weddingConfigRouter from "./wedding-config";
import galleryPhotosRouter from "./gallery-photos";
import loveStoryRouter from "./love-story";
import bankAccountsRouter from "./bank-accounts";
import guestbookRouter from "./guestbook";

const router: IRouter = Router();

router.use(healthRouter);
router.use(adminRouter);
router.use(storageRouter);
router.use(weddingConfigRouter);
router.use(galleryPhotosRouter);
router.use(loveStoryRouter);
router.use(bankAccountsRouter);
router.use(guestbookRouter);

export default router;
