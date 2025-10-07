import express from "express";
import userController from "../controller/user.js";
const router = express.Router();


router.post('/signup', userController.signup);
router.post('/login', userController.login);
router.get('/getData', userController.getData)
// router.post('/forgotPassword');
// router.post('/resetPassword');

export default router;