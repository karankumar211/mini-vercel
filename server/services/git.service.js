const { exec } = require("child_process");
const path = require("path");
const fs = require("fs");

class gitService {
  static cloneRepo(gitURL, slug) {
    return new Promise((resolve, reject) => {
      let outputPath = path.join(process.cwd(), "__outputs", slug);
      if (fs.existsSync(outputPath)) {
        fs.rmSync(outputPath, { recursive: true, force: true });
      }
      const command = `git clone ${gitURL} "${outputPath}"`;
      exec(command, (error, stout, stderr) => {
        if (error) {
          console.error(`Error: ${error.message}`);
          return reject("Failed to clone");
        }
        console.log("clone successfull");
        resolve(outputPath);
      });
    });
  }
}

module.exports = gitService;
