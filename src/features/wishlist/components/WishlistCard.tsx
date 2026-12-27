import {ActivityIndicator, Image, Pressable, StyleSheet, Text, View} from "react-native";
import {useAppDispatch, useAppSelector} from "@/AppStore.ts";
import {appColors} from "@/core/AppColors.ts";
import {appTextStyles} from "@/core/AppTextStyles.ts";
import {addToCartThunk} from "@/features/cart/cart_slice/CartSlice.ts";
import {Product} from "@/features/commerce/models/products_response/ProductsResponse.ts";
import {removeFromWishlistThunk} from "@/features/wishlist/wishlist_slice/WishlistSlice.ts";

export default function WishlistCard({product}: { product: Product }) {
    const dispatch = useAppDispatch();
    const adding = useAppSelector(state => state.cart.updatingIds[product.id]);
    const {price, priceAfterDiscount} = product;
    const hasDiscount = priceAfterDiscount !== undefined && priceAfterDiscount < price;
    const color = product.availableColors?.[0];

    return (
        <View style={styles.card}>
            <Image source={{uri: product.imageCover}} style={styles.image}/>
            <View style={styles.body}>
                <View style={styles.row}>
                    <Text numberOfLines={1} style={[appTextStyles.darkBlueMedium18, styles.flex]}>
                        {product.title}
                    </Text>
                    <Pressable style={styles.heart} hitSlop={8} accessibilityLabel="Remove from wishlist"
                               onPress={() => dispatch(removeFromWishlistThunk(product.id))}>
                        <Text style={styles.heartIcon}>♥</Text>
                    </Pressable>
                </View>

                <View style={styles.row}>
                    {color && <View style={[styles.dot, {backgroundColor: color}]}/>}
                    <Text style={appTextStyles.darkBlueNormal12}>
                        {color ? `${color} color` : product.category?.name}
                    </Text>
                </View>

                <View style={styles.row}>
                    <View style={[styles.row, styles.flex, styles.prices]}>
                        <Text style={appTextStyles.darkBlueMedium18}>
                            EGP {hasDiscount ? priceAfterDiscount : price}
                        </Text>
                        {hasDiscount && <Text style={styles.oldPrice}>EGP {price}</Text>}
                    </View>
                    <Pressable style={styles.button} disabled={adding}
                               onPress={() => dispatch(addToCartThunk(product))}>
                        {adding
                            ? <ActivityIndicator color={appColors.white}/>
                            : <Text style={appTextStyles.whiteMedium12}>Add to Cart</Text>}
                    </Pressable>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {flexDirection: "row", borderWidth: 1, borderColor: appColors.lightBlue, borderRadius: 16},
    image: {width: 115, height: 115, borderRadius: 16},
    body: {flex: 1, padding: 8, justifyContent: "space-between"},
    row: {flexDirection: "row", alignItems: "center", gap: 6},
    flex: {flex: 1},
    prices: {flexWrap: "wrap"},
    heart: {
        width: 30, height: 30, borderRadius: 15, backgroundColor: appColors.white,
        justifyContent: "center", alignItems: "center", elevation: 3,
        shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 4, shadowOffset: {width: 0, height: 2},
    },
    heartIcon: {fontSize: 18, color: appColors.blue},
    dot: {width: 14, height: 14, borderRadius: 7},
    oldPrice: {fontSize: 11, color: appColors.lightBlue, textDecorationLine: "line-through"},
    button: {
        minWidth: 96, height: 36, borderRadius: 18, backgroundColor: appColors.blue,
        justifyContent: "center", alignItems: "center",
    },
})
