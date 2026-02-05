const mysql = require('mysql2');
const express = require('express');
const e = require('express');
const app = express();
const port = 3000;

app.use(express.json());  //midelleware to parse data 34an 2kra2 el json mn el body

// Database connection
const db = mysql.createConnection({
  host: "localhost",
  port: 3306,
  user: "root",
  password: "",
  database: "ass5"
});

db.connect((err) => {
  if (err) {
    console.log("Error connecting to database:", err);
  } else {
    console.log("Connected to database successfully");
  }
});






//  SUPPLIERS TABLE 
app.post('/supplier-table', (req, res) => {

  const query = `
    CREATE TABLE Supplierss (
      SupplierID INT AUTO_INCREMENT PRIMARY KEY,
      SupplierName VARCHAR(255) NOT NULL,
      ContactNumber VARCHAR(20) NOT NULL
    )
  `;

  db.execute(query, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error creating Suppliers table", err });
    }
    res.status(200).json({ message: "Suppliers table created successfully" });
  });
});


//  PRODUCTS TABLE 
app.post('/product-table', (req, res) => {

  const query = `
    CREATE TABLE Products (
      ProductID INT AUTO_INCREMENT PRIMARY KEY,
      ProductName VARCHAR(255) NOT NULL,
      Price DECIMAL(10,2) NOT NULL,
      StockQuantity INT NOT NULL,
      SupplierID INT,
      FOREIGN KEY (SupplierID) REFERENCES Supplierss(SupplierID)
    )
  `;

  db.execute(query, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error creating Products table", err });
    }
    res.status(200).json({ message: "Products table created successfully" });
  });
});

//  SALES TABLE 

app.post('/sales-table',(req,res)=>{
    const query=`
    CREATE TABLE SALES(
    ID INT PRIMARY KEY AUTO_INCREMENT,
     PRODUCTID INT,
     QUANTITY INT,
     SALESDATE DATETIME,
    FOREIGN KEY (PRODUCTID) REFERENCES PRODUCTS(PRODUCTID)
    
    )`
    
db.execute(query,(err,result)=>{
    if(err){
        return res.status(500).json({message:"Error creating SALES table",err});
    }  else{        
    return res.status(200).json({message:"SALES table created successfully"});
}})

})


app.post('/add-category',(req,res)=>{
    const query=`
    ALTER TABLE PRODUCTS ADD CATEGORY VARCHAR (255)`
    db.execute(query , (err,result)=>{
        if(err){
            return res.status(500).json({message:"Error adding CATEGORY column",err});
        }else{
            return res.status(200).json({message:"CATEGORY column added successfully"});
        }
    })

})
app.delete('/remove-category',(req,res)=>{
    const query=`
    ALTER TABLE PRODUCTS DROP COLUMN CATEGORY`
    db.execute(query , (err,result)=>{
        if(err){
            return res.status(500).json({message:"Error adding CATEGORY column",err});
        }else{
            return res.status(200).json({message:"CATEGORY column Remove successfully"});
        }
    })

})

// 4- Change “ContactNumber” column in Suppliers to VARCHAR (15).
app.post('/change-suppliers',(req,res)=>{
    const query=`
    ALTER TABLE Supplierss MODIFY ContactNumber VARCHAR (15)`
    db.execute(query , (err,result)=>{
        if(err){
            return res.status(500).json({message:"Error adding CATEGORY column",err});
        }else{
            return res.status(200).json({message:" column  successfully"});
        }
    })

})



//5-Add a NOT NULL constraint to ProductName.
app.post('/add-constraint',(req,res)=>{
    const query ='ALTER TABLE PRODUCTS MODIFY ProductName VARCHAR(255) NOT NULL '
 db.execute(query,(err,result,fields)=>{
    if(err){
        return res.status(500).json({message:"Error adding NOT NULL constraint",err});
    }   else{               
    return res.status(200).json({message:"NOT NULL constraint added successfully"});
 }



}) })

// //6- Perform Basic Inserts: (0.5 Grade)
// a. Add a supplier with the name 'FreshFoods' and contact number '01001234567'.

app.post('/add-supplier',(req,res)=>{
    const query=`
    INSERT INTO Supplierss (SupplierName, ContactNumber) VALUES ('FreshFoods', '01001234567')`
    db.execute(query,(err,result)=>{
        if(err){
            return res.status(500).json({message:"Error adding supplier",err});
        }else{
            return res.status(200).json({message:"Supplier added successfully"});
        }           
        })
})


//b. Insert the following three products, all provided by 'FreshFoods':


app.post('/add-product',(req,res)=>{
    const query=`INSERT INTO PRODUCTS (productname,price,stockquantity) 
    VALUES 
    ('milk', 15.22, 50),
    ('bread', 10.50, 10),
    ('eggs', 20.75, 20)

    `
    db.execute(query,(err,result)=>{
        if(err){
            return res.status(500).json({message:"Error adding products",err});
        }else{
            return res.status(200).json({message:"Products added successfully"});
        }           
})  })



//c.

app.post('/modify-sales',(rea,res)=>{
    const query =`INSERT INTO SALES (PRODUCTID,QUANTITY,SALESDATE) 
    VALUES (1,5,'2025-02-20)')`


    db.execute(query,(err,result)=>{
        if(err){
            return res.status(500).json({message:"Error adding sales record",err});
        }else{
            return res.status(200).json({message:"Sales record added successfully"});
        }           

    })
})

//7.Update the price of 'Bread' to 25.00.

app.patch('/update-bread',(req,res)=>{
    const query=`UPDATE PRODUCTS SET PRICE=25.00 WHERE PRODUCTNAME='bread'`
    db.execute (query,(err,result)=>{
        if(err){
            return res.status(500).json({message:"Error updating bread price",err});
        }else{
            return res.status(200).json({message:"Bread price updated successfully"});
        }   
        
    })
})


//8.Delete the product 'Eggs'.

app.delete('/delete-eggs',(req,res)=>{
    const query=`DELETE FROM PRODUCTS WHERE PRODUCTNAME='eggs'`             
    db.execute(query,(err,result)=>{
        if(err){
            return res.status(500).json({message:"Error deleting eggs product",err});
        }else{
            return res.status(200).json({message:"Eggs product deleted successfully"});
        }   
    })
})


// 9- Retrieve the total quantity sold for each product.

app.get('/total-quantity-sold',(req,res)=>{
    const query=`SELECT P.ProductName, SUM(S.Quantity) AS TotalQuantitySold
    FROM PRODUCTS P
    JOIN SALES S ON P.ProductID = S.ProductID           
    GROUP BY P.ProductName`
    db.execute(query,(err,result)=>{
        if(err){    
            return res.status(500).json({message:"Error retrieving total quantity sold",err});
        }
        else{   
            return res.status(200).json({message:"Total quantity sold retrieved successfully",data:result});
        }
    })
})


//10-Get the product with the highest stock.
app.get('/highest-stock-product',(req,res)=>{
    const query=`SELECT * FROM PRODUCTS ORDER BY StockQuantity DESC LIMIT 1`            
    db.execute(query,(err,result)=>{

        if(err){

            return res.status(500).json({message:"Error retrieving highest stock product",err});
        }else{
            return res.status(200).json({message:"Highest stock product retrieved successfully",data:result});
        }           
    })
})



//11-Find suppliers with names starting with 'F'.

app.get('/suppliers-starting-with-f',(req,res)=>{
    const query=`SELECT * FROM Supplierss WHERE SupplierName LIKE 'F%'`


    db.execute(query,(err,result)=>{
        if(err){
            return res.status(500).json({message:"Error retrieving suppliers",err});
        }else{
            return res.status(200).json({message:"Suppliers retrieved successfully",data:result});
        }           
    })
})


//1212-Show all products that have never been sold.
app.get('/unsold-products',(req,res)=>{
    const query=`SELECT * FROM PRODUCTS WHERE ProductID NOT IN (SELECT DISTINCT ProductID FROM SALES)`

    db.execute(query,(err,result)=>{
        if(err){
            return res.status(500).json({message:"Error retrieving unsold products",err});      
        }else{
            return res.status(200).json({message:"Unsold products retrieved successfully",data:result});
        }
    })
})




//13-Get all sales along with product name and sale date.
app.get('/sales-with-product-names',(req,res)=>{
    const query=`SELECT S.ID, P.ProductName, S.Quantity, S.SaleDate
    FROM SALES S
    JOIN PRODUCTS P ON S.ProductID = P.ProductID`
    db.execute(query,(err,result)=>{
        if(err){
            return res.status(500).json({message:"Error retrieving sales with product names",err});
        }
        else{
            return res.status(200).json({message:"Sales with product names retrieved successfully",data:result});
        }
    })
})


//14-Create a user “store_manager” and give them SELECT, INSERT, and UPDATE permissions on all tables.

app.post('/create-store-manager',(req,res)=>{
    const query=`CREATE USER 'store_manager'@'localhost' IDENTIFIED BY 'manager
_password';

    GRANT SELECT, INSERT, UPDATE ON ass5.* TO 'store_manager'@'localhost';
    FLUSH PRIVILEGES;`          
    db.execute(query,(err,result)=>{
        if(err){
            return res.status(500).json({message:"Error creating store_manager user",err});         
        }else{
            return res.status(200).json({message:"store_manager user created successfully"});
        }
    })
})



//15-Revoke UPDATE permission from “store_manager”.



app.post('/revoke-update-store-manager',(req,res)=>{
    const query=`REVOKE UPDATE ON ass5.* FROM 'store_manager'@'localhost';          
    FLUSH PRIVILEGES;`
    db.execute(query,(err,result)=>{
        if(err){
            return res.status(500).json({message:"Error revoking UPDATE permission",err});      
        }else{
            return res.status(200).json({message:"UPDATE permission revoked successfully"});
        }
    })
})




// 16-Grant DELETE permission to “store_manager” only on the Sales table.

app.post('/grant-delete-sales-store-manager',(req,res)=>{
    const query=`GRANT DELETE ON ass5.SALES TO 'store_manager'@'localhost'; 
    FLUSH PRIVILEGES;`
    db.execute(query,(err,result)=>{    
        if(err){
            return res.status(500).json({message:"Error granting DELETE permission on SALES",err});      
        }else{
            return res.status(200).json({message:"DELETE permission on SALES granted successfully"});
        }           
    })
}
)


//HOME 
app.get('/', (req, res) => {
  res.send("Hello world");
});




app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
