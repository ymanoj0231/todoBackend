const mongoose = require('mongoose');

const task = new mongoose.Schema({
    name: String,
    customerId: Number
})

module.exports = mongoose.model("Task", task)