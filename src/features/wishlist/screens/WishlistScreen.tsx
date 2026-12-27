import {useCallback} from "react";
import {ActivityIndicator, FlatList, Image, StyleSheet, Text, View} from "react-native";
import {useFocusEffect} from "@react-navigation/native";
import {useAppDispatch, useAppSelector} from "@/AppStore.ts";
import {appTextStyles} from "@/core/AppTextStyles.ts";
import SearchBarAndCartRow from "@/features/commerce/screen/main_tabs/tabs/home_tab/componenets/SearchBarAndCartRow.tsx";
import WishlistCard from "@/features/wishlist/components/WishlistCard.tsx";
import {getWishlistThunk} from "@/features/wishlist/wishlist_slice/WishlistSlice.ts";

export default function WishlistScreen() {
    const dispatch = useAppDispatch();
    const {products, loading} = useAppSelector(state => state.wishlist);

    useFocusEffect(useCallback(() => {
        dispatch(getWishlistThunk())
    }, [dispatch]));

    return (
        <View style={styles.screen}>
            <Image style={styles.logo} source={require('@assets/ic_route_small.png')}/>
            <SearchBarAndCartRow/>
            <FlatList
                data={products}
                keyExtractor={item => item.id}
                renderItem={({item}) => <WishlistCard product={item}/>}
                contentContainerStyle={styles.list}
                ListEmptyComponent={loading
                    ? <ActivityIndicator/>
                    : <Text style={[appTextStyles.grayMedium18, styles.empty]}>Your wishlist is empty</Text>}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {flex: 1},
    logo: {marginHorizontal: 16},
    list: {padding: 16, gap: 16},
    empty: {textAlign: "center", marginTop: 40},
})
