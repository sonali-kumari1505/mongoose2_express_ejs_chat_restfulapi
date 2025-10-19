  let chat1=new Chat({
    from:"neha",
    to:"priya",
    msg:"send me home work",
    created_at:new Date()
  })
  chat1.save().then((res)=>{
    console.log(res);
  })