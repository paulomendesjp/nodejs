import { Router } from 'express';
import {ProductController} from "@/controllers/productController";
import {
    validateCreateProduct,
    validateProductId,
    validatePagination,
} from '../middleware/validation';

const router = Router();
const productController = new ProductController();

router.post('/',
    validateCreateProduct,
    productController.
);

export { router as healthRoutes };
