const m=require('mongoose');module.exports=m.model('Category',new m.Schema({cname:{type:String,required:true,unique:true},price:{type:Number,required:true,min:0}}));
