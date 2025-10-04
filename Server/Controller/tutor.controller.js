const tutorModel = require("../Model/tutor.model");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let uploadPath;
    if (file.fieldname === "photo") {
      cb(null, "uploads/photos/");
      uploadPath = "uploads/photos/";
    } else if (file.fieldname === "video") {
      cb(null, "uploads/videos/");
       uploadPath = "uploads/videos/";
    } else if (file.fieldname === "cert_images") {
      cb(null, "uploads/certificates/");
       uploadPath = "uploads/certificates/";
    } else {
      cb(null, "uploads/others/");
      uploadPath = "uploads/others/";
    }
    
    fs.mkdirSync(uploadPath, { recursive: true });
  },

  limits: {
  fileSize: 10 * 1024 * 1024,   // 10MB file size
  fieldSize: 10 * 1024 * 1024   // 10MB text field size
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({storage});

const createTutorProfile = async (req, res) => {
  try {
    const { about, certificates, education, availability, description, pricing } = req.body;
    console.log(req.user);
    
    const tutorData = {
      userId: req.user.id,
      about: JSON.parse(about),
      certificates: certificates ? JSON.parse(certificates) : [],
      education: JSON.parse(education),
      availability: JSON.parse(availability).availability || [],
      description: JSON.parse(description),
      pricing: JSON.parse(pricing),
    };

    // Certificate images
    if (req.files["cert_images"]) {
      tutorData.certificates = tutorData.certificates.map((cert, index) => ({
        ...cert,
        cert_image: `/uploads/certificates/${req.files["cert_images"][index].filename}`,
      }));
    }

    // Photo
    if (req.files["photo"]) {
      tutorData.photoUrl = `/uploads/photos/${req.files["photo"][0].filename}`;
    }

    // Video
    if (req.files["video"]) {
      tutorData.videoUrl = `/uploads/videos/${req.files["video"][0].filename}`;
    }

    const tutor = new tutorModel(tutorData);
    await tutor.save();

    res.status(201).json({ message: "Tutor profile created successfully", tutor });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create tutor profile" });
  }
};

module.exports = { upload, createTutorProfile };
