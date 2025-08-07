export  interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    createdAt: string;
}

export  interface CreateProductDTO {
    name: string;
    description: string;
    price: number;
}

export  interface PaginationParams {
    page?: number;
    limit?: number;
}

export  interface PaginationResponse<T> {
    data: T[];
    page: number;
    limit: number;
    total: number;
    totalPageNumbers: number;
}
