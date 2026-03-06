const mongoose = require("mongoose");
const Listing = require("../models/listing");
const initData = require("./data");


const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main().then(()=>console.log("connected to db"))
.catch((err)=> console.log(err))

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async ()=>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=> ({...obj, owner: "6968ed9f0a6bc88f0b6fa5bb"}));
    await Listing.insertMany(initData.data);
    console.log("data is initialised")
};

initDB();