const mongoose = require("mongoose");


const tutorSchema = new mongoose.Schema({
    userId: {type:mongoose.Schema.Types.ObjectId, ref: "User", require: true, unique: true},

    // Step 1: About
    about: {
      first_name: { type: String, required: true },
      last_name: { type: String, required: true },
      country: { type: String, required: true },
      subject_teach: { type: String, required: true },
      languages: [
        {
          language: { type: String, required: true },
          level: { type: String, required: true }
        }
      ],
      phone: {type: String},
      over18: {type: Boolean, required: true, default: false}
    },

    // Step 2: Photo
    photoUrl: { type: String },

    // Step 3: Certificate(s)
    certificates: [
      {
        cert_check: {type: Boolean, default: false},
        subject: {type: String, required: true},
        certification: {type: String, required: true},
        description: {type: String, required: true},
        issuedBy: {type: String, required: true},
        from_year: {type: Number, required: true},
        to_year: {type: Number, required: true},
        cert_image: {type: String, required: true}
      }
    ],

    education: [
      {
        check_edu: {type: Boolean, default: false},
        uni: { type: String, required: true },
        degree: {type: String, required: true},
        degree_type: {type: String, required: true},
        specialization: {type: String, required: true},
        start_year: {type: Number, required: true},
        end_year: {type: Number, required: true}
      }
    ],

    description: {
        introduction: {type: String, required: true},
        teaching: {type: String, required: true},
        motivate: {type: String, required: true},
        headline: {type: String, required: true}
    },

    availability: [
      {
        day: { type: String, required: true }, // e.g. Monday
        slots: [
          {
            startTime: { type: String, required: true }, // "09:00"
            endTime: { type: String, required: true }    // "17:00"
          }
        ],
        available: { type: Boolean, default: false }
      }
    ],

    pricing: {
      hourlyRate: { type: Number, required: true }
    },

    // Step 8: Video
    videoUrl: { type: String }, // path or cloud storage URL
  
    
},
    { timestamps: true }
)

module.exports = mongoose.model("Tutor", tutorSchema)