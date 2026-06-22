import express from "express";
import fs from "fs";

// Reading the Json File for Everycall

const File_Path = "./data/studentData.json";
const getFreshData = () => {
  try {
    return JSON.parse(fs.readFileSync(File_Path, "utf-8"));
  } catch (error) {
    return [];
  }
};

// For Fetching Student Data

export const getStudent = (req, res) => {
  try {
    const studentData = getFreshData();
    const id = Number(req.params.id);
    const student = studentData.find((student) => student.id === id);
    if (!student) {
      return res
        .status(400)
        .json({ success: false, message: "Student Not Found" });
    }
    return res.status(200).json({
      success: true,
      message: "Student Result Fetched",
      student: student,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};

// For Deleting Student Data

export const deleteStudent = (req, res) => {
  try {
    const studentData = getFreshData();
    const id = Number(req.params.id);
    const studentExist = studentData.find((student) => student.id === id);
    if (!studentExist) {
      return res
        .status(400)
        .json({ success: false, message: "Student Not Found" });
    }
    const updatedStudents = studentData.filter((student) => student.id !== id);
    fs.writeFileSync(
      "./data/studentData.json",
      JSON.stringify(updatedStudents, null, 2),
    );
    return res.status(200).json({
      success: true,
      message: "Student Deleted Successfully",
      student: studentExist,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};

// Add Student Data

export const createStudent = (req, res) => {
  try {
    const studentData = getFreshData();
    const { id, name, age } = req.body;
    const studentExist = studentData.find((student) => student.id === id);
    if (!id || !name || !age) {
      return res.status(400).json({
        success: false,
        message: "All fields (id, name, age) are required",
      });
    }
    if (studentExist) {
      return res
        .status(400)
        .json({ success: false, message: "Student Already Exsist" });
    }
    const newStudent = {
      id: Number(id),
      name: name,
      age: Number(age),
    };
    studentData.push(newStudent);
    fs.writeFileSync(
      "./data/studentData.json",
      JSON.stringify(studentData, null, 2),
    );
    return res.status(201).json({
      success: true,
      message: "Student Created Successfully",
      student: newStudent,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};

// Update Student Data

export const updateStudent = (req, res) => {
  try {
    const studentData = getFreshData();
    const id = Number(req.params.id);
    const { name, age } = req.body;
    const student = studentData.find((student) => student.id === id);
    if (!student) {
      return res
        .status(400)
        .json({ success: false, message: "Student Not Found" });
    }
    if (name) student.name = name;
    if (age) student.age = age;
    fs.writeFileSync(
      "./data/studentData.json",
      JSON.stringify(studentData, null, 2),
    );
    return res.status(200).json({
      success: true,
      message: "Student Upddated Successfully",
      student: student,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};
