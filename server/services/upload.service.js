// services/upload.service.js
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const fs = require('fs');
const path = require('path');
const mime = require('mime-types');

const s3 = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    }
});

class UploadService {

    static getAllFiles(dirPath, arrayOfFiles) {
        const files = fs.readdirSync(dirPath);
        
        arrayOfFiles = arrayOfFiles || [];

        files.forEach(function(file) {
            if (fs.statSync(dirPath + "/" + file).isDirectory()) {
              
                arrayOfFiles = UploadService.getAllFiles(dirPath + "/" + file, arrayOfFiles);
            } else {
                arrayOfFiles.push(path.join(dirPath, "/", file));
            }
        });

        return arrayOfFiles;
    }

    static async uploadDir(folderPath, projectSlug) {
        console.log(`[UploadService] Starting upload for ${projectSlug}...`);

        const allFiles = this.getAllFiles(folderPath);

        const uploadPromises = allFiles.map(async (file) => {
            const relativePath = path.relative(folderPath, file);
            const s3Key = `${projectSlug}/${relativePath.replace(/\\/g, '/')}`;

            const fileContent = fs.readFileSync(file);
            const contentType = mime.lookup(file) || 'application/octet-stream';

            const command = new PutObjectCommand({
                Bucket: process.env.AWS_BUCKET_NAME,
                Key: s3Key,
                Body: fileContent,
                ContentType: contentType
            });

            await s3.send(command);
        });

        await Promise.all(uploadPromises);
        
        console.log(`[UploadService] All files uploaded for ${projectSlug}`);
        
        return { 
            success: true, 
            url: `http://${process.env.AWS_BUCKET_NAME}.s3-website.${process.env.AWS_REGION}.amazonaws.com/${projectSlug}/index.html` 
        };
    }
}

module.exports = UploadService;