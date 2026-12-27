import {Product} from "@/features/commerce/models/products_response/ProductsResponse.ts";

export interface WishlistResponse {
    status: string
    count: number
    data: Product[]
}
