const Customer = require('./schemas/customers')
const UserTokens = require('./schemas/userTokens')
const bcrypt = require('bcrypt')
const jwt = require("jsonwebtoken")

const login = async (req, res) => {
    try {

        console.log("inside login ");
        const { body: { email, password } } = req;
        const customer = await Customer.findOne({ email });
        console.log("customer", customer)
        if (!customer) {
            return res.status(404).send("User not found")
        }
        if (!bcrypt.compare(password, customer.password)) {
            return res.status(401).send("unauthorized")
        }

        const token = jwt.sign(
            { email: email, customerId: customer.customerId },
            'SECRET_KEY',
            { expiresIn: '1h' }
        );

        return res.status(200).send({ token })

    } catch (error) {
        console.log("error during register", error.body || error);
        res.status(error.statusCode || 500).send(error.body || error)
    }

}

const register = async (req, res) => {
    try {
        console.log("inside register", req.body);
        const { body: { email = "", password = "", name = "", mobileNumber = "" } = {} } = req;
        const hashedPassword = await bcrypt.hash(password, 10);
        const customers = await Customer.find({});
        console.log("===customers===", customers.length);

        await Customer.create({
            email,
            password: hashedPassword,
            name,
            mobileNumber,
            customerId: customers.length + 1
        })
        res.status(201).send(`user with email ${email} created`)
    } catch (error) {
        console.log("error during register", error.body || error);
        res.status(error.statusCode || 500).send(error.body || error)
    }

}

module.exports = {
    register,
    login
}