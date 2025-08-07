import { Request, Response } from 'express';
import { CreateProductDTO, PaginationParams}    from "@/models/Product";

export class ProductController {

  async createProduct( req: Request, res: Promise<Response> ) : Promise<Response> {
    try {
      const prductData: createProductDTO = {
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
      }

      const new Product  = await
    }
  }
}
