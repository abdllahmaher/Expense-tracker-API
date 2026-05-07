const express = require('express');
const dotenv = require('dotenv')
const cors = require('cors')
const swaggerUi = require('swagger-ui-express')
const yaml = require('yamljs')
dotenv.config()
const expenseRouter = require('./routes/expenseRoutes.js')
const authRouter = require('./routes/authRoutes.js')
const globalErrorHandler = require('./middleware/errorHandler.js')

//----swagger docs
const swaggerDocument = yaml.load('./swagger.yaml')

//----env variables
const PORT = process.env.PORT

//----config
const connectDB = require('./config/db.js')

//----application
const app = express()
app.use(express.json())
app.use(cors())

//----Routes
app.use('/auth',authRouter)
app.use('/expenses',expenseRouter)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))

//----error handler
app.use(globalErrorHandler)

//----start server
connectDB()
app.listen(PORT,()=>{
  console.log('listening to port',PORT)
})

