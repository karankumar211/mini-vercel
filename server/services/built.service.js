const {exec} = require('child_process');
const path = require('path'); 

class builtService {

    static async builtProject(id, projectPath){
        return new Promise((resolve , reject)=>{
            const command = `npm install && npm run build`; 

            const child = exec (command , {cwd : projectPath , maxBuffer: 1024 * 1024 * 5}, (error , stdout, stderr) =>{
                if(error){
                    return reject(error.message); 
                    
                }
                console.log("[built.service] build successfull ");
                const builtFolderPath = path.join(projectPath , 'dist');
                return resolve(builtFolderPath);
            })
            //live streaming log 
            child.stdout.on('data', (data) =>console.log(`[built Logs] : ${data.toString()}`)); 
            child.stderr.on('data', (data) => console.error(`[built Error] : ${data.toString()}`));
        })
    }
}


module.exports = builtService;