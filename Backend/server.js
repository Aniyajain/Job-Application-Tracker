require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const cors = require("cors");
app.use(express.json());
app.use(cors());
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Atlas Connected");
})
.catch((error) => {
    console.log("Error in Connection", error);
});
// mongoose.connect("mongodb://127.0.0.1:27017/ApplicationTracker").then(()=>{
//     console.log("Mongoose Connected ");
    
// }).catch((error)=>{
//     console.log("Error in Connection", error);

// });
const PORT = process.env.PORT || 5000;

const userRoute = require("./route/UserRoute");
app.use("/api", userRoute);

const jobRoute = require("./route/JobRoute");
app.use("/jobapi" , jobRoute);

const applicationRoute = require("./route/ApplicationRoute");
app.use("/applicationapi" , applicationRoute);

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
    // console.log("Server is running on 5000 port ");
    
});