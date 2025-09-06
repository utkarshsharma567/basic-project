const express = require('express');
const app = express();
const path = require('path')

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname,"public")));
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get("/",(req,resp)=>{
      const now = new Date();
      let hour = now.getHours();
      let greeting = "hello";

      if(hour >= 5 && hour < 12){
          greeting = "Good Morning 🌅";
      }else if(hour >= 12 && hour < 18){
           greeting = "Good Afternoon 🌞";
      }else if(hour >= 18 && hour < 22){
           greeting = "Good Evening 🌇  ";
      }else {
    greeting = "Good Night 🌙";
  }
     





    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    var currentTime = `${hours}:${minutes}:${seconds}`;
    
    resp.render("card",{currentTime,greeting});
})


app.listen(3500);