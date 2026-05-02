    import express from "express";
    import cors from "cors"
    import { checkConnectionDB } from "./DB/models/connectionDB.js";
    import studentRouter from "./modules/students/student.controller.js";
    import { DB_URI, PORT } from "../config/config.service.js";
    import careerRoutes from "./modules/career/career.controller.js";
import careerRouter from "./modules/career/career.controller.js";



    const app = express()
    const port = 3000

    const bootstrap = () => {

    app.use(cors())
    app.use(express.json())

    app.get("/", (req,res)=> res.status(200).json({message:"Backend is running"}))

    checkConnectionDB()

    app.use("/students", studentRouter)
    app.use("/career", careerRouter)

    app.use("{/*demo}", (req, res, next) => {
        next(new Error(`404 Url ${req.originalUrl} not found`, { cause: 404 }))
    })

    app.use((err, req, res, next) => {
        res.status(err.cause || 500).json({
        message: err.message,
        stack: err.stack
        })
    })

    app.listen(port, () => console.log(`Server is running on Port ${PORT}`))
    }


// app.get("/api/users", (req, res) => {
//   res.json([
//     { id: 1, name: "Karim" },
//     { id: 2, name: "Ahmed" }
//   ]);
// });

// app.listen(3000, "0.0.0.0", () => {
//   console.log("Server running");
// });
    export default bootstrap