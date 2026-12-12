import express from 'express';
import feedbackController from '../controllers/feedbackController.js';

const feedbackRoute = express.Router();


feedbackRoute.post("/addfeedback", feedbackController.addFeedback);

feedbackRoute.get("/feedbacks", feedbackController.getFeedbacks);
feedbackRoute.put("/feedbacks/:id", feedbackController.editFeedback);



export default feedbackRoute;