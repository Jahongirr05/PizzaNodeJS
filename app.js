require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const path = require('path');
const crypto = require('crypto');
const app = express();
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));
if(process.env.NODE_ENV==='production') app.set('trust proxy',1);
app.use(express.urlencoded({extended:false,limit:'32kb'}));
app.use(express.static(path.join(__dirname,'public')));
app.use('/theme',express.static(path.join(__dirname,'node_modules/bootswatch/dist/flatly')));
app.use('/chart',express.static(path.join(__dirname,'node_modules/chart.js/dist')));
async function start(){
 if(!process.env.MONGO_URI || !process.env.SESSION_SECRET) throw Error('Set MONGO_URI and SESSION_SECRET in .env');
 await mongoose.connect(process.env.MONGO_URI);
 app.use(session({secret:process.env.SESSION_SECRET,resave:false,saveUninitialized:false,store:MongoStore.create({mongoUrl:process.env.SESSION_MONGO_URI || process.env.MONGO_URI,collectionName:'sessions'}),cookie:{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',maxAge:86400000}}));
 app.use((req,res,next)=>{
  if(!req.session.csrf) req.session.csrf=crypto.randomBytes(32).toString('hex');
  res.locals.csrf=req.session.csrf;
  res.locals.user=req.session.user;
  res.locals.message=req.session.message || '';
  delete req.session.message;
  if(req.method==='POST' && req.body._csrf!==req.session.csrf) return res.status(403).send('Invalid form token. Reload the page.');
  next();
 });
 app.use('/',require('./routes/mainRouter'));
 app.use((req,res)=>res.status(404).render('error',{error:'Page not found'}));
 app.use((err,req,res,next)=>{console.error(err.message);if(res.headersSent)return next(err);res.status(500).render('error',{error:'Something went wrong. Please try again.'});});
 app.listen(process.env.PORT || 3000,'0.0.0.0',()=>console.log('Server ready on port '+(process.env.PORT || 3000)));
}
start().catch(err=>{console.error(err.message);process.exit(1);});
