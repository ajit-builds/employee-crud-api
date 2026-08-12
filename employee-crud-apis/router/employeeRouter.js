const express = require('express');
const Employee = require('../models/Employee');

const router = express.Router();
router.get('/',async (request, response) => {
    try {
        const employee=await Employee.findAll();
        response.status(200).json(employee);
    } catch (error) {
        response.status(500).json({mesage:error.message});
        
    }
});
router.get('/',async (request, response) => {
    try {
        const employee=await Employee.findById(params.Employee.id);
        if(!employee){
            return response.status(404).json({message:"Employee not Found"});
            
        }
        response.status(200).json(employee);
    } catch (error) {
        response.status(500).json({mesage:error.message});
        
    }
});

router.post('/',async (request,response)=>{
    try {
        const {name,username,password,email,department,role,salary}=request.body;
        if(!name){
            return response.status(400).json({message:"Name field is required"});
        }
        if(!username){
            return response.status(400).json({message:"Username field is required"});
        }
        if(!email){
            return response.status(400).json({message:"Email field is required"});
        }
        if(!password){
            return response.status(400).json({message:"Password field is required"});
        }
        if(!department){
            return response.status(400).json({message:"Department field is required"});
        }
        if(!role){
            return response.status(400).json({message:"Role field is required"});
        }
        if(!salary){
            return response.status(400).json({message:"Salary field is required"});
        }
        const employee=await Employee.create(request.body);
        response.status(201).json({message:"Employee Created Successfully!!!",createdEmployee:employee});
    } catch (error) {
        response.status(500).json({message:error.message});
    }
});

router.put('/:id',async (request,response)=>{
    try {
          const {name,username,password,email,department,role,salary}=request.body;
        if(!name){
            return response.status(400).json({message:"Name field is required"});
        }
        if(!username){
            return response.status(400).json({message:"Username field is required"});
        }
        if(!email){
            return response.status(400).json({message:"Email field is required"});
        }
        if(!password){
            return response.status(400).json({message:"Password field is required"});
        }
        if(!department){
            return response.status(400).json({message:"Department field is required"});
        }
        if(!role){
            return response.status(400).json({message:"Role field is required"});
        }
        if(!salary){
            return response.status(400).json({message:"Salary field is required"});
        }
        const employee=await Employee.findByIdAndUpdate(request.params.id,request.body);

        if(!employee){
            return response.status(404).json({message:"Employee Not Found!!"});
        }
        response.status(200).json({message:"Employee updated Successfully!!",updatedEmployee:employee});
    } catch (error) {
        response.status(500).json({message:error.message});     
    }
});
router.delete("/:id",async (request,response)=>{
    try {
        const employee=Employee.findByIdAndDelete(request.params.id);
        if(!employee){
            return response.status(404).json({message:"Employee not found"});

        }
        response.status(200).json({message:"Employee updated Successfully!!",deletedEmployee:employee});
    } catch (error) {
        response.status(500).json({message:error.message});
        
    }
});
module.exports=router;