import prisma from "../db/prisma";
import { ValidateAllFieldTypes, ValidateEmptyField } from "../validators/field_validators";

let FindAllDepartment = async (req, res) =>{
    try{
        let allDepartment = await prisma.department.findMany()
    res.json({
        message: "all departments found",
        data: allDepartment
    })

    }catch(e){
        res.status(500).json({
        error: "something went wrong",
        stack: e?.message
    })

    }
}

let FindDepartmentByID = async (req,res) =>{
    try{
            let id = req.params.id
            if(id === ""){
                res.status(400).json({
                    error: "id cannot be empty"
                })
                return
            }
            if (isNaN(id)){
                res.status(400).json({
                    error:"id must be a number",
                })
                return
            }
            let matchDepartment = await prisma.department.findUnique({
                where: {
                    id: Number(req.params.id),
                },
            });
            res.status(200).json({
                message: "department found",
                data: matchDepartment
            })
    } catch (e){
        res.status(500).json({
            error: "something went wrong",
            stack: e?.message
        })
    }
}

let CreateDepartment= async(req, res)=>{
    try{
        const data = req.body
        if(!data || Object.keys(data).length === 0) {
            res.status(400).json({error: "request body required"})
            return
        }
        const {name} = data
        if (name === undefined){
            res.status(400).json({error: "name is required"})
            return
        }
        let validateMsg = ValidateAllFieldType("name",name)
        if(validateMsg!=null){
            res.status
        }

    }catch(e){

    }
}

let UpdateDepartment = async (req, res)=>{
    try{
        let id = req.params.id
        if (id === "" || isNaN (id)){
            res.status(400).json({
                error: "id must be a valid number"
            })
            return

        }
        
    }
    catch(e){

    }
}

let DeleteDepartment= async (req, res)=>{

}

export {FindAllDepartment, FindDepartmentByID, CreateDepartment, UpdateDepartment, DeleteDepartment}