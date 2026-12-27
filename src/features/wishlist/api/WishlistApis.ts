import {apiClient} from "@/core/ApiClient.ts";
import {Product} from "@/features/commerce/models/products_response/ProductsResponse.ts";
import {WishlistResponse} from "@/features/wishlist/model/WishlistResponse.ts";

export async function getWishlist(): Promise<Product[]> {
    const response = await apiClient.get<WishlistResponse>("v1/wishlist")
    return response.data.data
}

export async function removeFromWishlist(productId: string): Promise<void> {
    await apiClient.delete(`v1/wishlist/${productId}`)
}
