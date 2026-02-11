import { ThemeProvider } from "@/components/theme-provider";
import { CartProvider, useCart } from "@/context/cart-context";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs as WebTabs } from "expo-router/tabs";
import { NativeTabs } from "expo-router/unstable-native-tabs";
import { Platform, useWindowDimensions, Text, View } from "react-native";
import * as AC from "@bacons/apple-colors";

export default function Layout() {
  return (
    <ThemeProvider>
      <CartProvider>
        <TabsLayout />
      </CartProvider>
    </ThemeProvider>
  );
}

function TabsLayout() {
  if (process.env.EXPO_OS === "web") {
    return <WebTabsLayout />;
  } else {
    return <NativeTabsLayout />;
  }
}

function WebTabsLayout() {
  const { width } = useWindowDimensions();
  const { itemCount } = useCart();
  const isMd = width >= 768;
  const isLg = width >= 1024;

  return (
    <WebTabs
      screenOptions={{
        headerShown: false,
        ...(isMd
          ? {
              tabBarPosition: "left",
              tabBarVariant: "material",
              tabBarLabelPosition: isLg ? undefined : "below-icon",
            }
          : {
              tabBarPosition: "bottom",
            }),
      }}
    >
      <WebTabs.Screen
        name="index"
        options={{
          title: "Menu",
          tabBarIcon: (props) => <MaterialIcons {...props} name="restaurant-menu" />,
        }}
      />
      <WebTabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarIcon: (props) => (
            <View style={{ position: 'relative' }}>
              <MaterialIcons {...props} name="shopping-cart" />
              {itemCount > 0 && (
                <View style={{
                  position: 'absolute',
                  top: -6,
                  right: -6,
                  backgroundColor: AC.systemRed,
                  borderRadius: 10,
                  minWidth: 20,
                  height: 20,
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingHorizontal: 4,
                }}>
                  <Text style={{
                    color: 'white',
                    fontSize: 12,
                    fontWeight: '600',
                    fontVariant: ['tabular-nums'],
                  }}>
                    {itemCount > 99 ? '99+' : itemCount}
                  </Text>
                </View>
              )}
            </View>
          ),
        }}
      />
      <WebTabs.Screen
        name="orders"
        options={{
          title: "Orders",
          tabBarIcon: (props) => <MaterialIcons {...props} name="receipt" />,
        }}
      />
    </WebTabs>
  );
}

function NativeTabsLayout() {
  const { itemCount } = useCart();

  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Menu</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          {...Platform.select({
            ios: { sf: { default: "menucard", selected: "menucard.fill" } },
            default: {
              src: <NativeTabs.Trigger.VectorIcon family={MaterialIcons} name="restaurant-menu" />,
            },
          })}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="cart">
        <NativeTabs.Trigger.Label>Cart</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          {...Platform.select({
            ios: { sf: { default: "cart", selected: "cart.fill" } },
            default: {
              src: <NativeTabs.Trigger.VectorIcon family={MaterialIcons} name="shopping-cart" />,
            },
          })}
        />
        {itemCount > 0 && (
          <NativeTabs.Trigger.Badge>{itemCount > 99 ? '99+' : itemCount.toString()}</NativeTabs.Trigger.Badge>
        )}
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="orders">
        <NativeTabs.Trigger.Label>Orders</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          {...Platform.select({
            ios: { sf: { default: "receipt", selected: "receipt.fill" } },
            default: {
              src: <NativeTabs.Trigger.VectorIcon family={MaterialIcons} name="receipt" />,
            },
          })}
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
