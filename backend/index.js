const express = require('express')
const cors = require('cors')
const port = 7500
const app=express()
app.use(cors())
app.use(express.json())


const { MongoClient, ServerApiVersion, Collection } = require('mongodb');
const uri = "mongodb+srv://maxproject:test123@cluster0.x2s3f3r.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        await client.connect();
       const items =client.db("store").collection("chocos")
       
       app.post("/update",async(req,res)=>{
        const data=req.body;
        const result=await items.insertOne(data);
        res.send(result);

       })
   

        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);


app.listen(port,()=>{
   console.log("listen to port",port);
    
})