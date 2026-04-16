import mongoose from "mongoose";
const { MONGO_URI_DEV, ENVIRONMENT } = process.env;

export const connectDb = (async () => {
  try {
    let mongoUri;
    if (ENVIRONMENT === "dev") {
      mongoUri = MONGO_URI_DEV;
    } else {
      mongoUri = MONGO_URI_DEV;
    }

    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 15000,
    });

    console.log("✅ Database Connected Successfully");
    return conn.connection.db; // 👈 return the raw MongoDB connection
  } catch (error) {
    console.log("DB Connection Error:", error);
    throw error;
  }
})();

//disconnect db connection//
process.on("SIGINT", () => {
  console.log("Closing server");
  disconnectDB();
  process.exit();
});

//close server connection//
process.on("exit", () => {
  console.log("Server closed");
});

export const disconnectDB = () => {
  mongoose.disconnect();
  console.log("Database disconnected successfully");
};
