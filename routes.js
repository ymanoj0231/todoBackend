console.log("====main routes file===");
const express=require('express');
const router=express.Router()
const dbRoutes=require('./database/routes');

router.use(dbRoutes);

module.exports=router

