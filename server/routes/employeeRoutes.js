const express = require('express');
const { createemployee,getemployeebyid,getemployee,updateemployee,deleteemployee } = require('../controllers/employeeContollers');

const router = express.Router();


router.post('/employee-save',createemployee);
router.get("/employee-data/:id",getemployeebyid);
router.get("/employee",getemployee);
router.put("/employee-data/:id",updateemployee);
router.delete("/employee-data/:id",deleteemployee);

module.exports = router;