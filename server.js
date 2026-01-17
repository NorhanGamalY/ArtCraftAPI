const express = require("express");
const app = express();


app.get("/paintings", (req,res)=>{
    res.send("Hello From Get All Paintings")

})
app.listen(7000,()=>{
    console.log("Express Server Started on Port 7000")
})


module.exports = app;