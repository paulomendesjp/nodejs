import { v4 as uuidv4 } from 'uuid';
import { CreateProductDTO, PaginationParams, Product, PaginationResponse}    from "@/models/Product";

export class ProductService {
    private products: Product[] = [];

    async createProduct(productData: CreateProductDTO) : Promise<Product> {
        const newProduct: Product = {
            id: uuidv4(),
            name: productData.name,
            description: productData.description,
            price: productData.price,
            createdAt: new Date().toISOString(),
        };

        this.products.push(newProduct);
        return  newProduct;
    }

    async getProductById(id: string ) : Promise<Product | null> {
        const product = this.products.find(p => p.id === id);
        return product || null;
    }

    async getAllProducts(params: PaginationParams ) : Promise<PaginationResponse<Product>> {
        const page = params.page || 1;
        const limit = params.limit || 10;

        const validatePage = Math.max(1, page);
        const validateLimit = Math.max(1, Math.min(100, limit));

        const startIndex = (validatePage - 1 ) * validateLimit

    }


}
