import express from "express"
import jwt from "jsonwebtoken"
import cookieParser from "cookie-parser"
import cors from "cors"

const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

const users = [{ id: 1, email: "test@test.com", password: "123456" }]

const ACCESS_SECRET = "access_secret"
const REFRESH_SECRET = "refresh_secret"

app.get("/",(req,res)=>{
    res.send("homepage");
})

app.post("/login", (req, res) => {
    const user = users.find(u => u.email === req.body.email)
    if (!user) return res.sendStatus(401)

    const accessToken = jwt.sign({ id: user.id }, ACCESS_SECRET, { expiresIn: "15m" })
    const refreshToken = jwt.sign({ id: user.id }, REFRESH_SECRET, { expiresIn: "7d" })

    res
        .cookie("accessToken", accessToken, { httpOnly: true })
        .cookie("refreshToken", refreshToken, { httpOnly: true })
        .json({ message: "Logged in" })
})


app.post("/refresh", (req, res) => {
    const token = req.cookies.refreshToken
    if (!token) return res.sendStatus(401)

    jwt.verify(token, REFRESH_SECRET, (err, user) => {
        if (err) return res.sendStatus(403)

        const newAccess = jwt.sign({ id: user.id }, ACCESS_SECRET, { expiresIn: "15m" })
        res.cookie("accessToken", newAccess, { httpOnly: true }).sendStatus(200)
    })
})


app.get("/me", (req, res) => {
    const token = req.cookies.accessToken
    if (!token) return res.sendStatus(401)

    jwt.verify(token, ACCESS_SECRET, (err, user) => {
        if (err) return res.sendStatus(401)
        res.json({ id: user.id })
    })
})


app.post("/logout", (req, res) => {
    res.clearCookie("accessToken")
    res.clearCookie("refreshToken")
    res.sendStatus(200)
})

app.listen(5000, () => console.log("Server listening on port 5000"))
