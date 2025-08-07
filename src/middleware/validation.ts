import { Request, Response, NextFunction }  from "express";
import { body, param, query, validationResult }  from 'express-validator';

export const handleValidationErrors = (req : Request, res: Response, next: NextFunction) : Response  | void => {
    const errors  = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            error: 'Validation Failed',
            details: errors.array()
       });
    }
    next();
}

export const validateProductId = [
    body('id')
        .isUUID()
        .withMessage('Invalid product ID'),
    handleValidationErrors
];

export const validateCreateProduct = [
    body('name')
        .trim()
            .isString()
            .isLength({ min: 3 })
            .withMessage('Name mus be at least 3 characters long')
            .escape(),
    body('description')
        .optional()
        .trim()
        .isString()
        .escape(),
    body('price')
        .isFloat({ min: 0.01 })
        .withMessage('Price must be a positive number greater than 0'),
    handleValidationErrors
];

export const validatePagination= [
    body('page')
        .optional()
        .isInt()
        .withMessage('Page must be a positive Integer')
        .toInt(),
    body('limit')
        .optional()
        .isInt({ min : 1, max: 100 })
        .withMessage('Limit must be a positive Integer')
        .toInt(),
    handleValidationErrors
];

