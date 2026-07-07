import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
export declare class ProductService {
    private productRepository;
    constructor(productRepository: Repository<Product>);
    findAll(category?: string): Promise<Product[]>;
    findAllAdmin(): Promise<Product[]>;
    findOne(id: number): Promise<Product>;
    create(dto: CreateProductDto): Promise<Product>;
    update(id: number, dto: Partial<CreateProductDto>): Promise<Product>;
    remove(id: number): Promise<void>;
}
