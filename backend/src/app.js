import express from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import AuthRoutes from './routes/auth.js'
import GigRoutes from './routes/gig.js'
import BidRoutes from './routes/bid.js'
import HireRoutes from './routes/hire.js'

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(cors(
    {
        origin:"http://localhost:5173",
        credentials:true
    }
))


app.use('/api/auth',AuthRoutes)
app.use('/api/gigs',GigRoutes)
app.use('/api/bids',BidRoutes,HireRoutes)

app.get('/', (req, res) => {
      res.send("GigFlow API is running 🚀");
})

export default app