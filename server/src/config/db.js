import mongoose from 'mongoose';


const connectDB = async() => {
    try{
        await mongoose.connect(process.env.DB_URL);
        console.log("DB Connected");
    }
    catch(err){
        console.log(err);
    }
}


export default connectDB;