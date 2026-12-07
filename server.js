const express=require("express");
const app=express();
const port=process.env.PORT||3000;
console.log("Iam in server.js");
app.use(express.static("frontend"))
app.use(express.json())
const users=[
    {
        "id":1,
        "name":"John Doe",
        "image":"john.png",
        "gender":"Male"
    },
    { 
       "id":2,
       "name":"Jane Doe",
        "image":"jane.png",
        "gender":"female" 
    }
]
var newId=3;
app.get("/api/users",function(req,res)
{
    if(users.length==0){
        res.status(200).json({
            "message":"0 users found"
        })
    }
    res.status(200).json(users);
}
);
function findIndex(id)
{
    for(var i=0;i<users.length;i++)
    {
        if(users[i].id==id){
            return i;
        }
    }
    return -1;
}
app.get("/api/users/randomUser", function(req, res) {

    const randomIndex = users[Math.floor(Math.random() * users.length)];
    return res.status(200).json(randomIndex);
      
});
app.get("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1)
    {
         res.status(400).json({
            "message":"user not found"
        });
    }
    return res.status(200).json(users[index]);
});


app.post("/api/users",function(req,res){
//  console.log(req.body);
//  return res.json({});
if(!req.body.name)
{
    res.status(400).json({"message":"name is required"})
}
if(!req.body.gender)
{
    res.status(400).json({"message":"gender is required"})
}
if(!req.body.image)
{
    res.status(400).json({"message":"gender is required"})
}

const newUser={
    "id":newId++,
    "name":req.body.name,
    "gender":req.body.gender,
    "image":req.body.image
}
users.push(newUser);
return res.status(201).json({
    "message":"User Created Successfully ",
    newUser
})
});
app.patch("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id)
    if(index==-1)
    {
        return res.status(404).json({
            "message":"user Not Found"
        });
    }
        if(req.body.name){
            users[index].name=req.body.name;
        }
         if(req.body.gender){
            users[index].gender=req.body.gender;
        }
         if(req.body.image){
            users[index].image=req.body.image;
        }
    return res.status(200).json({
        "message":"user send successfully",
        "Updated user": users[index]
    });
});
app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id)
    if(index==-1)
    {
        return res.status(404).json({
            "message":"user Not Found"
        });
    }
    const deletedUser=users[index];
    users.splice(index,1);
     return res.status(200).json({
        "message":"user deleted successfully",
        "deleted":deletedUser
        
    });


});

app.listen(port,function()
{
    console.log("Server is running on port:http://localhost:" + port);

});
