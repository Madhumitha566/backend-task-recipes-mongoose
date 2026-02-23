import express from "express"
import recipeRoute from './routes/recipesRoute.js'
import mongoose from "mongoose"

const app=express()

mongoose.connect('mongodb+srv://madhu_db_user:Madhu08,@cluster1.p3cctck.mongodb.net/')
.then(()=>console.log('mongodb is connected'))
.catch((err)=>console.log(err))

app.use(express.json())

app.use('/recipes',recipeRoute)

app.listen(5000,()=>{
    console.log('server is running on port 5000')
})