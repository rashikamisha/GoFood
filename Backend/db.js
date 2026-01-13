//reading data from database 

const mongoose = require("mongoose");

const mongoURI = "mongodb+srv://mankmern:mankmern@mernproject.bicx37m.mongodb.net/gofood?retryWrites=true&w=majority";


const mongoDB = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log("✅ MongoDB connected");

        const fetched_data = await mongoose.connection.db.collection("food_items");
        fetched_data.find({}).toArray(async function(err, data){
            const foodCategory = await mongoose.connected.db.collection("foodCategory");
            foodCategory.find({}).toArray(function(err, catData){
                if(err){
                    console.log(err)
                }else{
                    global.food_items = data;
                    global.foodCategory = catData;
                };
            })
        });

       

    } catch (err) {
        console.log("❌ Error:", err);
    }
};

module.exports = mongoDB; 
