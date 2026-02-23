import mongoose from "mongoose";


const connectToMongoDB = async () => {


    try {
        // chatapp project in mongo db 
        // mongoose.connect('mongodb+srv://govardhan:bFpQpipzSDTSNkBL@chatapp.2vv1agy.mongodb.net/?retryWrites=true&w=majority').then(() => console.log("mongodb is connected ..."))

        await mongoose.connect(process.env.MONGGDB_URL)
        .then(() => console.log("connnected to mongoDB..."))

        // mern node project in mongo db 
        // await mongoose.connect('mongodb+srv://govardhanjpg6940:vqvPFdC8pNEUHkPF@mern.iaex5ee.mongodb.net/?retryWrites=true&w=majority')
        //     .then(() => console.log(" connected to mongoDB ..."))


    }
    catch (error) {
        console.log(error.message, " error message ...")
    }

}

export default connectToMongoDB;