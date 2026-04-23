import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./src/config/db.js";
import UserRoutes from "./src/routes/UserRoutes.js";
import errorHandler from "./src/middleware/errorHandler.js";
import createUserTable from "./src/data/createUserTable.js";

dotenv.config();


const app=express();
const port =process.env.PORT|| 5001;

app.use(express.json());

app.use(cors( ));

//Routes
app.use("/api", UserRoutes);

//server error
app.use(errorHandler);

//create table
createUserTable();


//Testing postGres

app.get("/",async (req,res)=>{
    const result=await pool.query("SELECT current_database()");
      console.log(result.rows[0]);
     res.send(`The database name is : ${result.rows[0].current_database}`)
});

//server listening

app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`);
})