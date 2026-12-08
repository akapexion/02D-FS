import express from 'express';
import feedbackController from '../controllers/feedbackController.js';

const feedbackRoute = express.Router();


feedbackRoute.post("/addfeedback", feedbackController.addFeedback);

feedbackRoute.get("/feedbacks", feedbackController.getFeedbacks);



export default feedbackRoute;