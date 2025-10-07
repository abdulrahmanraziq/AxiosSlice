import mongoose from "mongoose";
import "dotenv/config";

const MONGODB_URL = process.env.MONGO_DB_URL;

const MONGODB_APP = process.env.MONGO_DB_APP;

const url = `${MONGODB_URL}${MONGODB_APP}`;

mongoose
  .connect(url)
  .then(() => {
    console.log("Mongo Db Connect");
  })
  .catch((err) => {
    console.log("Mongo Db Connection Failed", err);
  });

export { mongoose };
