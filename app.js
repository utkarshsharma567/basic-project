const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true}));



app.get('/', (req,resp)=>{
    fs.readdir('./files',function(err,files){
        // console.log(files);
        if(err) return resp.send("error hai");
        
        else resp.render('aution',{files});
    })
})
app.get('/create', (req,resp)=>{
  resp.render("creat");
    })


app.post("/save",(req,resp)=>{
    var currentDate = new Date();
    var date = `${currentDate.getDate()}-${currentDate.getMonth() + 1}-${currentDate.getFullYear()}`;

    fs.writeFile(`./files/${date}.txt`,req.body.content,function (err){
        if(err) return resp.status(500).send(err);
        resp.redirect("/")
    })
})



app.get("/edit/:filename",(req,resp)=>{
    fs.readFile(`./files/${req.params.filename}`,"utf-8",function(err,data){
    if(err) return resp.send(err);
         resp.render('edit',{data,filename:req.params.filename});
        });
    })
app.get("/hisab/:filename",(req,resp)=>{
   fs.readFile(`./files/${req.params.filename}`,"utf-8",function(err,data){
    if(err) return resp.send(err);
resp.render("hisab",{data,filename: req.params.filename,})
   })
        });
    
app.get("/delete/:filename",(req,resp)=>{
    fs.unlink(`./files/${req.params.filename}`,function(err,data){
    if(err) return resp.send(err);
         resp.redirect("/")
        });

    })
app.post("/update/:filename",(req,resp)=>{
    fs.writeFile(`./files/${req.params.filename}`,req.body.hisab,function(err){
    if(err) return resp.send(err);
         resp.redirect("/");
        

        });
        });

app.listen(4000);