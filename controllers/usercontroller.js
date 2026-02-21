 import User from "../models/user.js";
 import mongoose from "mongoose";

 async function handleGetAllUsers(req, res) {
    const allDbUsers = await User.find({});
    return res.json(allDbUsers);
 }

 async function handleGetUserById(req, res) {
 const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
       return res.json(user);
 }

 async function handleUpdateUserById(req, res) {
    await User.findByIdAndUpdate(req.params.id, { lastName: "changed"});
    return res.json({ status: "user updated sucessfully" })
 }

 async function handleDeleteUserById(req, res) {
     await User.findByIdAndDelete(req.params.id);
    return res.json({ status: "user deleted sucessfully" });
 }

 async function handleCreateNewUser(req, res) {
   const body = req.body;
   if (
    !body ||
    !body.first_name ||
    !body.last_name ||
    !body.email ||
    !body.gender ||
    !body.job
 ) {
    return res.status(400).json({ message: "All fields are required" });
 };
 
 const result = await User.create({
      firstName: body.first_name,
      lastName: body.last_name,
      email: body.email,            
      gender: body.gender,
      job: body.job,
   });
   return res.status(201).json({ message: "sucess", id: result._id });
 }

 export default { 
   handleGetAllUsers,
   handleGetUserById,
   handleUpdateUserById,
   handleDeleteUserById,
   handleCreateNewUser 
};