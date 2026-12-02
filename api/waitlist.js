// Legacy endpoint retired. The landing page uses the official Web3Forms client API.
module.exports=function handler(req,res){res.setHeader("Cache-Control","no-store");return res.status(410).json({ok:false,message:"Please use the current SCALEN early access form."});};
