import express from "express";
import  controller from "../controllers/usercontroller.js";

const router = express.Router();


router.route("/").get(controller.handleGetAllUsers).post(controller.handleCreateNewUser);


router
.route("/:id")
.get(controller.handleGetUserById)
.patch(controller.handleUpdateUserById)
.delete(controller.handleDeleteUserById);


 
export default router;