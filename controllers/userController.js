const Log=require('../config/logger');

exports.home=async(req,res)=>{
 await Log('backend','info','controller','Home API called');
 res.json({success:true,message:'Welcome'});
};
