import connectDB from "./config/db.config";


const startServer = async () =>{

try{
    await connectDB();
} catch (error) {
    console.error("Error starting server:", error);
    process.exit(1);
}
}

startServer();