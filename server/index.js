const express = require("express")
const app = express();
const dotenv = require('dotenv');
const  route  = require("./routes");
const connectToMongoDb = require("./config/mongo-connect");


dotenv.config();
const PORT =process.env.PORT


connectToMongoDb();

app.use(express.json())
app.use('/api',route)


app.get('/',()=>console.log("HERE"))

app.listen(PORT,()=>{
    console.log(`✅ Server is running at the port ${PORT}`);
})