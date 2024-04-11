const multer = require('multer');
const fs = require('fs');
const path = require('path');
const express = require('express');
const router = express.Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = path.join(__dirname, '..', 'uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

router.post('/violenceVideo', upload.single('videoFile'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('No files were uploaded.');
    }
    res.send('File uploaded successfully.');
});

// 서버측 routes/upload.js에 추가
router.get('/videos', (req, res) => {
    const uploadDir = path.join(__dirname, '..', 'uploads');
  
    fs.readdir(uploadDir, (err, files) => {
      if (err) {
        console.log(err);
        return res.status(500).send("Failed to list videos.");
      }
  
      res.json(files);
    });
  });  

module.exports = router;
