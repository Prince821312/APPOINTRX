import validator from "validator"
import bcrypt from "bcrypt"
import { v2 as cloudinary} from "cloudinary"
import doctomodel from "../models/doctormodel.js"

const addDoctor = async (req, res) => {
  try {
    const { name, email, password, speciality, degree, experience, about, fees, address } = req.body;
    const imageFile = req.file;

    if ( !name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address) {
      return res.status(500).json({ success: false, message: "Missing details" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email" });
    }

    if (!validator.isStrongPassword(password)) {
      return res.status(400).json({ success: false, message: "Weak password" });
    }

    const existingDoctor = await doctomodel.findOne({ email });
    if (existingDoctor) {
      return res.status(409).json({ success: false, message: "Email already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    let parsedAddress;
    try {
      parsedAddress = typeof address === 'string' ? JSON.parse(address) : address;
    } catch {
      return res.status(400).json({ success: false, message: "Invalid address format" });
    }

    const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: "image" });

    const newDoctor = new doctomodel({
      name,
      email,
      password: hashedPassword,
      image: imageUpload.secure_url,
      speciality,
      degree,
      experience,
      about,
      fees,
      address: parsedAddress,
      date: Date.now()
    });

    await newDoctor.save();

    res.status(201).json({ success: true, message: "Doctor added" });

  } catch (error) {
    console.error("Add Doctor Error:", error);
    res.status(500).json({ success: false, message: error.message || "Internal Server Error" });
  }
};


export {addDoctor}