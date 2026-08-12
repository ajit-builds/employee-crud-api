const express = require('express');
const employeeRouter = require('./router/employeeRouter');
const db = require('./config/db');
const cors = require('cors');


const app = express();

app.use(express.json());
app.use('/employee', employeeRouter);
app.use(cors());
app.listen(4000, () => {
    console.log("Server is running on port 4000");
});