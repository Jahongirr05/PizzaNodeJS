const Message=require('../models/Message');
exports.form=(req,res)=>res.render('contact',{values:{},errors:{}});
exports.send=async(req,res)=>{const values={name:String(req.body.name||''),email:String(req.body.email||''),body:String(req.body.body||'')};try{await Message.create(values);req.session.message='Message sent successfully.';res.redirect('/contact');}catch(e){if(e.name!=='ValidationError')throw e;res.status(400).render('contact',{values,errors:e.errors});}};
exports.list=async(req,res)=>res.render('messages',{messages:await Message.find().sort({createdAt:-1,_id:-1}).lean()});
