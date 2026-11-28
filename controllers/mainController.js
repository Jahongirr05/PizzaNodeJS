const User = require('../models/User');
const bcrypt = require('bcrypt');
exports.homeIndex=(req,res)=>res.render('home');
exports.userIndex=(req,res)=>res.render('user');
exports.adminIndex=(req,res)=>res.render('admin');
exports.registerGet=(req,res)=>res.render('register');
exports.loginGet=(req,res)=>res.render('login');
exports.registerPost=async(req,res)=>{
 const username=String(req.body.username||'').trim(); const password=String(req.body.password||'');
 if(!/^[a-zA-Z0-9_.-]{3,40}$/.test(username)||password.length<6||Buffer.byteLength(password)>72){req.session.message='Use 3–40 letters/numbers for username and a password of at least 6 characters (max 72 bytes).';return res.redirect('/register');}
 if(await User.findOne({username})){req.session.message='This user already exists!';return res.redirect('/register');}
 try{await User.create({username,password:await bcrypt.hash(password,10),role:'user'});}catch(e){if(e.code===11000){req.session.message='This user already exists!';return res.redirect('/register');}throw e;}
 req.session.message='Successful registration! You can log in.';res.redirect('/login');
};
exports.loginPost=async(req,res)=>{
 const user=await User.findOne({username:String(req.body.username||'').trim()});
 if(!user || !await bcrypt.compare(String(req.body.password||''),user.password)){req.session.message='Login failed!';return res.redirect('/login');}
 req.session.regenerate(err=>{if(err)return res.status(500).send('Session error');req.session.user={id:user._id,username:user.username,role:user.role};req.session.save(err=>{if(err)return res.status(500).send('Session error');res.redirect(user.role==='admin'?'/admin':'/messages');});});
};
exports.logout=(req,res)=>req.session.destroy(()=>{res.clearCookie('connect.sid');res.redirect('/');});
