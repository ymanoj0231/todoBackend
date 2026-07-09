const taskModel = require('./schemas/tasks')
const jwt = require('jsonwebtoken')

const getAllTasks = async (req, res) => {
    try {
        console.log("===inside taks")
        const jwtData = jwt.verify(req.headers.authorization, "SECRET_KEY")
        const tasks = await taskModel.find({
            customerId: jwtData.customerId
        });
        return res.status(200).send({ body: tasks })
    } catch (error) {
        console.log("===error===", error);
        res.status(error.statusCode || 500).send(error.message || error.body)
    }
}

const getTaskById = async (req, res) => {
    try {
        const id = req.params.id
        console.log("===id===", id, "==type", typeof id);
        const jwtData = jwt.verify(req.headers.authorization, "SECRET_KEY")
        const task = await taskModel.findById(id)
        return res.send(task || id)
    } catch (error) {
        res.status(error.statusCode).send(error.message || error.body)
    }
}

const createTask = async (req, res) => {
    try {
        console.log("inside create task")
        const jwtData = verifyToken(req.headers.authorization)
        const task = await taskModel.create({ ...req.body, customerId: jwtData.customerId })
        return res.status(200).send("task created")
    } catch (error) {
        res.status(error.statusCode).send(error.message || error.body)
    }
}

const updateTask = async (req, res) => {
    try {
        console.log("===reBody===", req.body);
        let query = req.params.id ? { _id: req.params.id } : { name: req.params.name };
        console.log("query==", query);
        const jwtData = jwt.verify(req.headers.authorization, "SECRET_KEY")
        const task = await taskModel.updateOne({ ...query, customerId: jwtData.customerId }, req.body)
        return res.status(200).send(task)
    } catch (error) {
        console.log("===error===", error);
        res.status(error.statusCode).send(error.message || error.body)
    }
}

const deleteTask = async (req, res) => {
    try {
        console.log("===reBody===", req.params.id);
        const jwtData = jwt.verify(req.headers.authorization, "SECRET_KEY")
        const task = await taskModel.findOneAndDelete({ _id: req.params.id, customerId: jwtData.customerId })
        console.log("====", task);

        return res.status(200).send("task Deleted")
    } catch (error) {
        res.status(error.statusCode).send(error.message || error.body)
    }
}

const verifyToken = (token) => {
    return jwt.verify(token, "SECRET_KEY")
}

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
}