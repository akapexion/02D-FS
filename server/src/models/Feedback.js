import mongoose from "mongoose";

const feedbackDesign = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },

    email : {
        type : String,
        required : true
    },

    message : {
        type : String,
        required : true
    }
});

const Feedback = mongoose.model("Feedback", feedbackDesign);
export default Feedback;