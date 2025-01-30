import { Router } from "express";
import { body, check, oneOf, validationResult } from "express-validator";
import { handleMiddlewareError } from "./modules/middleware";
import { createProduct, deleteProduct, getOneProduct, getProducts, updateProduct } from "./handlers/product";
import { createUpdate, deleteUpdate, getOneUpdate, getUpdates, updateUpdate } from "./handlers/update";
const router = Router();

// Product
router.get("/product",getProducts);
router.get("/product/:id", getOneProduct);
router.put(
  "/product/:id",
  body("name").isString(),
  handleMiddlewareError,
  updateProduct
); // the difference between put and patch is that put is used to update the entire object while patch is used to update only the fields that are passed in the request
router.post(
  "/product",
  body("name").isString(),
  handleMiddlewareError,
  createProduct
);
router.delete("/product/:id", deleteProduct);

// Updates
router.get("/updates", getUpdates);
router.get("/update/:id", getOneUpdate);
router.put(
  "/update/:id",
  body("title").optional(),
  body("body").optional(),
  oneOf([
    check("status").equals("IN_PROGRESS").optional(),
    check("status").equals("SHIPPED").optional(),
    check("status").equals("DEPRECATED").optional(),
  ]),
  body("version").optional(),
  handleMiddlewareError,
  updateUpdate
);
router.post(
  "/update",
  body("title").exists().isString(),
  body("body").exists().isString(),
  body("product").exists().isString(),
  handleMiddlewareError,
  createUpdate
);
router.delete("/update/:id", deleteUpdate);

// Update Points
router.get("/updatepoint", () => {});
router.get("/updatepoint/:id", () => {});
router.put(
  "/updatepoint/:id",
  body("name").optional().isString().escape(),
  body("description").optional().escape().isString(),
  () => {}
);
router.post("/updatepoint", () => {});
router.delete("/updatepoint/:id", () => {});

router.use((err,req,res,next)=>{
  console.log(err);
  res.json({message: 'Router Handler'})
})

export default router;
