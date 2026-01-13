const express = require('express');
const mongoDB = require("./db");
const app = express();
const port = 5000;
const cors = require("cors");
const corsOptions ={
   origin:'*', 
   credentials:true,            //access-control-allow-credentials:true
   optionSuccessStatus:200,
}


// Connect MongoDB
mongoDB();

app.use((req, res, next)=>{
  res.setHeader("Access-Cantrol-Allow-Origin", "https://localhost:3000")
  res.header(
    "Acess-Cantrol-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  next();
})
app.use(cors(corsOptions)) // Use this after the variable declaration
// app.use(cors());
// app.options('*', cors());

app.use(express.json());
app.use('/api', require("./Routes/CreatUser"));
app.use('/api', require("./Routes/DisplayData"));
app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
