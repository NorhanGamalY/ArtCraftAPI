const readBody = (req)=>{
    return new Promise ((resolve, reject)=>{
        let body ="";
        let newProduct = null;
        req.on("data", chunk=> body+= chunk.toString());
        req.on("end", ()=>{
            try{
                newProduct=body ? JSON.parse(body) : {}   ;  
                resolve(newProduct);  
            }catch(err){
                reject("Failed to Parse Body"+err)
            }
                
        })
    })

}

const createResponse = (res, statusCode, resBody) => {
    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });
    res.write(JSON.stringify(resBody));
    res.end();
}


module.exports = {
    readBody,
    createResponse
}