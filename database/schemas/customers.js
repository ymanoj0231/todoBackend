const mongoose = require('mongoose');

const Customers = new mongoose.Schema({
    // firstName: String,
    // lastName: String,
    // customerId: Number,
    email: {
        type: String,
        required: true,
        unique: true,

    },
    password: {
        type: String,
        required: true
    },
    customerId: {
        type: Number,
        required: true,
        unique: true
    },
    mobileNumber: {
        type: String,
        required: true
    },
})

module.exports = mongoose.model("Customers", Customers)