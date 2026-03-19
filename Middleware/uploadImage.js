const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 100000);
    // 0 - 1 => 0.9 , 0.889  = 89999.5454 = 899999
    cb(null, uniqueName + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

const uploadProfileImage = upload.single("profileImage");
// 1- Check File
// 2- Configurations
// 3- req.file (single) / req.files(arr)

module.exports = uploadProfileImage;
