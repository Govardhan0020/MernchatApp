import expross from "express"
import { sendMessage, getMessages } from "../controllers/messages.controller.js";
import protectRoute from "../middleware/protectRoute.js";

const router = expross.Router()

router.get("/:id", protectRoute, getMessages )
router.post("/send/:id", protectRoute, sendMessage )


export default router;
