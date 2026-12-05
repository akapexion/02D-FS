import Feedback from "../models/Feedback.js"

const feedbackController = {
    addFeedback : async (req, res) => {
        try{
            const {name, email, message} = req.body;
            await Feedback.insertOne({
                name,
                email,
                message
            });

            res.send({message : "Feedback recorded successfully"});
        }
        catch(err){
            console.log(err);
        }
    }
}

export default feedbackController;