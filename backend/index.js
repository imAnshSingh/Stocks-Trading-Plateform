const dotenv = require("dotenv").config()
const express = require("express");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const cors = require("cors")
const app = express();
const mongoose = require("mongoose");
const holdingsModel = require("./model/HoldingModel")
const positionModel = require("./model/PositionModel")

const OrderModel = require("./model/OrderModel");


const PORT = process.env.PORT || 3000;

main()
.then(()=> console.log("Database connected!")).catch(err => console.log(err));
async function main (){
    await mongoose.connect(process.env.MONGO_URL)
    
}
app.use(cors({ origin: true, credentials: true }))
app.use(bodyParser.json())
app.use(cookieParser());

app.use("/", require("./routes/user"))



// fatching all data from holding collection

app.get("/allHoldings", async (req, res)=>{
    const allHoldingData = await holdingsModel.find({});
    res.json(allHoldingData);
})

// fatching all data from position collection

app.get("/allPositions", async (req, res)=>{
    const allPositionData = await positionModel.find({});
    res.json(allPositionData);
})

// fatching all data from order collection

app.get("/allOrders", async (req, res)=>{
    const allOrderData = await OrderModel.find({});
    res.json(allOrderData);
})

app.post("/newOrder", async (req, res)=> {
    const quantity = req.body.qty ?? req.body.qyt ?? 0;
    const newOrder = new OrderModel({
        name : req.body.name,
        qty : quantity,
        qyt : quantity,
        price : req.body.price,
        mode : req.body.mode
    })
    await newOrder.save();
    res.send("done!")
})

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}...`);
});