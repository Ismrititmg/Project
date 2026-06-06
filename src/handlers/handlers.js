import prisma from "../db/prisma.js";
import {ValidateAllFieldTypes, ValidateEmptyField} from "../validators/field_validators.js"
let FindAllStudents = async (req, res) => {
  try {
    let allStudents = await prisma.students.findMany()
    res.json({
      message: "all students found",
      data: allStudents
    })
  } catch (e) {
    res.status(500).json({
      error: "something went wrong",
      stack: e?.message
    })
  }
}
let FindStudentById = async (req, res) => {
  try {
    let id = req.params.id
    //empty validation with bad request status
    if (id === "") {
      res.status(400).json({
        error: "id cannot be empty",
      })
      return
    }
    //check if id is number or not and must return status related to it
    if (isNaN(id)) {
      res.status(400).json({
        error: "id must be a number",
      })
      return
    }
    let matchStudent = await prisma.students.findUnique({
      where: {
        id: Number(req.params.id),
      },
    });
    res.status(200).json({
      message: "student found",
      data: matchStudent
    })
  } catch (e) {
    res.status(500).json({
      error: "something went wrong",
      stack: e?.message
    })
  }
}
let CreateStudent = async (req, res) => {
  try {
    const data = req.body
    if (!data || Object.keys(data).length === 0) {
      res.status(400).json({ error: "request body required" })
      return
    }
    const { email, name, rollNo } = data
    if (email === undefined || name === undefined || rollNo === undefined) {
      res.status(400).json({ error: "email, name and rollNo are required" })
      return
    }
    let validateMsg = ValidateAllFieldTypes("email", email)
    if (validateMsg != null) {
      res.status(400).json({
        error: validateMsg
      })
      return
    }
    validateMsg = ValidateAllFieldTypes("name", name)
    if (validateMsg != null) {
      res.status(400).json({
        error: validateMsg
      })
      return
    }
    validateMsg = ValidateAllFieldTypes("rollNo", rollNo)
    if (validateMsg != null) {
      res.status(400).json({
        error: validateMsg
      })
      return
    }
    let createdStudent = await prisma.students.create({
      data: data
    })
    res.status(201).json({
      message: "student created successfully",
      data: createdStudent
    })
  } catch (e) {
    res.status(500).json({
      error: "something went wrong",
      stack: e?.message
    })
  }
}
let UpdateStudent = async (req, res) => {
  try {
    let id = req.params.id
    if (id === "" || isNaN(id)) {
      res.status(400).json({
        error: "id must be a valid number"
      })
      return
    }
    let { name, email, rollNo } = req.body
    const updateData = {}
    if (name !== undefined) {
      let validateMsg = ValidateAllFieldTypes("name", name)
      if (validateMsg != null) {
        res.status(400).json({ error: validateMsg })
        return
      }
      updateData.name = name
    }
    if (email !== undefined) {
      let validateMsg = ValidateAllFieldTypes("email", email)
      if (validateMsg != null) {
        res.status(400).json({ error: validateMsg })
        return
      }
      updateData.email = email
    }
    if (rollNo !== undefined) {
      let validateMsg = ValidateAllFieldTypes("rollNo", rollNo)
      if (validateMsg != null) {
        res.status(400).json({ error: validateMsg })
        return
      }
      updateData.rollNo = Number(rollNo)
    }
    if (Object.keys(updateData).length === 0) {
      res.status(400).json({
        error: "No valid fields provided for update"
      })
      return
    }
    let updatedStudent = await prisma.students.update({
      where: {
        id: Number(id),
      },
      data: updateData,
    })
    res.status(200).json({
      message: "student updated successfully",
      data: updatedStudent
    })
  } catch (e) {
    res.status(500).json({
      error: "cannot update student",
      stack: e?.message
    })
  }
}
let DeleteStudent = async (req, res) => {
  try {
    let id = req.params.id
    let deletedStudent = await prisma.students.delete({
      where: {
        id: Number(id),
      }
    })
    res.status(200).json({
      message: `Student with id ${id} deleted successfully`,
      data: deletedStudent
    })
  } catch (e) {
    res.status(500).json({
      error: "something went wrong",
      stack: e?.message
    })
  }
}

export {FindAllStudents, FindStudentById, CreateStudent, UpdateStudent, DeleteStudent}
