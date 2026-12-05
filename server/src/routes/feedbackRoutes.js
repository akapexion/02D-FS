import express from 'express';
import feedbackController from '../controllers/feedbackController.js';

const feedbackRoute = express.Router();


feedbackRoute.post("/addfeedback", feedbackController.addFeedback);



export default feedbackRoute;