const express = require('express');

const router = express.Router();
const Contact = require('../models/contactModel');


//Dislay all contacts
router.get('/', async(req, res) => {
    try{
        const contacts = await Contact.find({});
        res.json(contacts);
    }catch(error){
    
        console.error(error);}

});         

//Display single contact
router.get('/:id', async(req, res) => {
    try{
        const contact = await Contact.findById(req.params.id);
        res.json(contact);
    }catch(error){
        console.error(error);
       // return res.status(500).json({message:"Server Error"});
    }
    
});
//create new contact
router.post('/', async(req, res) => {
    console.log(req.body);
    const { name, email, phone,address } = req.body;

    try{
        const contact = await Contact.create({ name, email, phone, address });
        res.json(contact);
    }catch(error){
        console.error(error);
        //return res.status(500).json({message:"Server Error"});
    }
    
    
    
    //res.json({message:"Create new contact"});


    
});




//update contact
router.put('/:id', async(req, res) => {
   console.log(req.body);

    const { name, email, phone,address } = req.body;

    try{
        const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, {new:true});   
        res.json(contact);
    }catch(error){
        console.error(error);
        //return res.status(500).json({message:"Server Error"});
    }
});

//delete contact
router.delete('/:id', async(req, res) => {
    try{
        const contact = await Contact.findByIdAndDelete(req.params.id);   
        res.json(contact);
    }catch(error){
        console.error(error);
        //return res.status(500).json({message:"Server Error"});
    }

    //res.json({message:"Delete contact"});
});


module.exports = router;