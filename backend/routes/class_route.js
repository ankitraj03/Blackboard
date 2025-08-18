import express from 'express';
import Class from '../models/class_model.js';

const router = express.Router();

router.post("/create", async (req, res) => {
  try {
    const { institute, teacher, className } = req.body;

    if (!institute || !teacher || !className) {
      return res.status(400).json({ error: "All fields are required!" });
    }

    
    const newData = new Class({ institute, teacher, className });
    await newData.save();

    
    res.status(201).json({ id: newData._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error while creating classroom" });
  }
});

export default router;
