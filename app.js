console.log("starting toDo project");
const routes = require('./routes')
const express = require('express')
const cors = require('cors')
const app = express();

app.use(express.json())
app.use(cors({
    origin: "http://localhost:5000"
}))

app.use(routes)

app.listen(3000, () => {
    console.log("app started on the port 3000");

})