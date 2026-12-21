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


router.get('/videos', (req, res) => {
    const uploadDir = path.join(__dirname, '..', 'uploads');
  
    fs.readdir(uploadDir, (err, files) => {
      if (err) {
        console.log(err);
        return res.status(500).send("Failed to list videos.");
      }
      // 파일명이 업로드 시각(ms)으로 시작하므로 역순 정렬하면 최신순이 된다
      const videoFiles = files
        .filter((file) => file.endsWith('.mp4'))
        .sort()
        .reverse();

      res.json(videoFiles);
    });
  }); 

module.exports = router;
