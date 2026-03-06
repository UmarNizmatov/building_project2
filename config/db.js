import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const con = await mongoose.connect(process.env.DB_URL).catch((err) => {
      console.log(err);
      throw err;
    });
    console.log(`MongoDB Connected: ${con.connection.host}`);
  } catch (error) {
    throw error;
  }
};
export default connectDB;
