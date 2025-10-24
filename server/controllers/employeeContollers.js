const { db } = require("../db");

const createemployee = (req, res) => {
  console.log('Incoming Body:', req.body);

  const { name, department, salary } = req.body;
  console.log(name, department, salary);


  if (!name || !department || !salary) {
    return res.status(400).json({ error: "All fields are required" });
  }

 
  const sql = `INSERT INTO employee_data (name, department, salary) VALUES (?, ?, ?)`;
  db.query(sql, [name, department, salary], (err, results) => {
    if (err) {
      console.error("Database Error:", err);
      return res.status(500).json({ error: "Error inserting data" });
    }

    res.status(201).json({
      success: true,
      message: "Employee data successfully submitted",
    });
  });
};


const getemployeebyid = (req, res) => {
  try {
    const { id } = req.params;

    const getQuery = `SELECT * FROM employee_data WHERE id  = ?`;

    db.query(getQuery, [id], (error, result) => {
      if (error) {
        res.status(500).json({ error: "Internal Server Error" });
      } else {
        res.status(200).json(result);
      }
    });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};


const getemployee = (req, res) => {
  const sql = "SELECT * FROM employee_data"; 
  db.query(sql, (err, results) => {
    if (err) {
      res.status(500).json({ error: "Error fetching data" });
    } else {
      res.status(200).json(results);
    }
  });
};


const updateemployee = async (req, res) => {
  try {
    const { id  } = req.params;
    const {
      name,department,salary
    } = req.body;
console.log( name,department,salary,id);

  
    
    const sql = `UPDATE employee_data 
                 SET    name = ? ,department =? ,salary = ?
                 WHERE id  = ?`;

   
    await new Promise((resolve, reject) => {
      db.query(
        sql,
        [
          name,department,salary,id
        ],
        (err, results) => {
          if (err) {
            reject(err);
          } else {
            resolve(results);
          }
        }
      );
    });

    res.status(200).json({ message: "employee updated successfully" });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const deleteemployee = (req, res) => {
  const { id  } = req.params;

 
  if (!id ) {
    return res.status(400).json({ error: " ID is required" });
  }

 
  const sqlDeleteEmployee = `DELETE FROM emplemployee_dataoyee WHERE id  = ?`;

  db.query(sqlDeleteEmployee, [id], (err, results) => {
    if (err) {
      console.error("Error deleting employee:", err);
      return res.status(500).json({ error: "Error deleting the employee" });
    }

    if (results.affectedRows === 0) {
   
      return res.status(404).json({ error: "employee not found" });
    }

    res.status(200).json({
      success: true,
      message: "employee successfully deleted",
    });
  });
};


  
  
  

  module.exports = {

  createemployee,getemployeebyid,getemployee,updateemployee,deleteemployee
  };
  