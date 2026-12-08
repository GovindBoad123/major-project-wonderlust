/*  const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");


main()
  .then(()=>{
    console.log("connect to DB")
  })
.catch((err)=>{
    console.log(err);
});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wonderlust');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

const initDB = async () =>{
    await Listing.deleteMany({});
    initData.data=initData.data.map((obj)=>({...obj, owner: '6b0f0cd4d815414e879182d0'}));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
};

initDB(); 


 */

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wonderlust");
    console.log("Connected to DB");
}

const initDB = async () => {
    const user = await User.findOne({ username: "govindgurjar" });

    if (!user) {
        throw new Error("User not found!");
    }

    await Listing.deleteMany({});

    const updatedData = initData.data.map((obj) => ({
        ...obj,
        owner: user._id
    }));

    const result = await Listing.insertMany(updatedData);

    console.log("Inserted Listings:", result.length);
    console.log("Owner ID:", user._id);
    console.log("Data initialized successfully!");
};

main()
    .then(initDB)
    .catch(console.log)
    .finally(async () => {
        await mongoose.connection.close();
    });
