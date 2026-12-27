import {Image, ImageSourcePropType, View} from "react-native";
import HomeTab from "./tabs/home_tab/HomeTab.tsx";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {appColors} from "@/core/AppColors.ts";
import {useEffect} from "react";
import {useAppDispatch} from "@/AppStore.ts";
import {getCartThunk} from "@/features/cart/cart_slice/CartSlice.ts";
import WishlistScreen from "@/features/wishlist/screens/WishlistScreen.tsx";

function TabIcon({focused, imageSource}: { focused: boolean, imageSource: ImageSourcePropType }) {
    return (
        <View style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: focused ? appColors.white : appColors.blue,
            justifyContent: "center",
            alignItems: "center",
        }}>
            <Image style={{tintColor: focused ? appColors.blue : appColors.white}} source={imageSource}/>
        </View>
    )
}

export default function MainTabsScreen() {
    const dispatch = useAppDispatch();
    useEffect(() => {
        dispatch(getCartThunk())
    });
    const Tab = createBottomTabNavigator();

    return (<Tab.Navigator screenOptions={{
        tabBarLabelVisibilityMode: 'unlabeled',
        headerShown: false,
        tabBarStyle: {
            backgroundColor: appColors.blue,
            paddingTop: 12,
            height: 80,
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
        }
    }}>
        <Tab.Screen name={"Home"} component={HomeTab} options={{
            tabBarIcon: ({focused}) => <TabIcon focused={focused} imageSource={require("@assets/ic_home.png")}/>
        }}/>

        <Tab.Screen name={"Categories"} component={HomeTab} options={{
            tabBarIcon: ({focused}) => <TabIcon focused={focused} imageSource={require("@assets/ic_cart.png")}/>
        }}/>
        <Tab.Screen name={"WishList"}component={WishlistScreen} options={{
            tabBarIcon: ({focused}) => <TabIcon focused={focused}
                                                imageSource={require("@assets/ic_wishlist.png")}/>
        }}/>
        <Tab.Screen name={"Profile"} component={HomeTab} options={{
            tabBarIcon: ({focused}) => <TabIcon focused={focused} imageSource={require("@assets/ic_profile.png")}/>
        }}/>

    </Tab.Navigator>);
}