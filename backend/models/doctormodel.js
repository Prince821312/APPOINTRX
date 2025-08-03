import mongoose from "mongoose"

const doctorSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true },
    email:       { type: String, required: true, unique: true },
    password:    { type: String, required: true },
    image:       { type: String, required: true },   // lowercase `image`
    speciality:  { type: String, required: true },
    degree:      { type: String, required: true },
    experience:  { type: String, required: true },
    about:       { type: String, required: true },
    available:   { type: Boolean, default: true },
    fees:        { type: Number, required: true },

    // If address is an embedded object and you want required keys inside it,
    // define a sub‑schema; otherwise, you can leave it as Mixed/Object:
    address:     { type: Object, required: true },

    // Naming `date` in lowercase avoids confusion with the global Date type.
    date:        { type: Number, required: true },

    slotBooked:  { type: Object, default: {} }
  },
  {
    minimize: false
  }
);

const doctormodel = mongoose.models.doctor || mongoose.model('Doctor', doctorSchema);

export default doctormodel;
