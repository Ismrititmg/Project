import { CreateDepartment, DeleteDepartment, FindAllDepartment, FindDepartmentByID, UpdateDepartment} from "../handlers/department.js"
import router from "./routes.js"
router.get("/", FindAllDepartment)
router.get("/:id", FindDepartmentByID)
router.post("/",CreateDepartment)
router.put("/:id", UpdateDepartment)
router.delete("/:id", DeleteDepartment)
export default router;