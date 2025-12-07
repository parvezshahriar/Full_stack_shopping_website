import express from 'express';
import {getProduct,createProduct,getProducts,updateProduct,deleteProduct} from '../controller/productController.js';

const app = express.Router();

route.get("/",getProducts);
route.get("/:id",getProduct);
route.post("/",createProduct);
route.put("/:id",updateProduct);
route.delete("/:id",deleteProduct);

export default app;
