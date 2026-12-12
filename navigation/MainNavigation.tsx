import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeScreen } from "../screens/HomeScreen";
import { CharacterScreen } from "../screens/CharacterScreen";
import { linking, navigationRef, openPendingNotificationLink, RootStackParamList } from "../config/linking";

const Stack = createNativeStackNavigator<RootStackParamList>();

export const MainNavigation = () => {
    return (
        <NavigationContainer linking={linking} ref={navigationRef} onReady={openPendingNotificationLink}>
            <Stack.Navigator>
                <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Лента персонажей' }} />
                <Stack.Screen name="Character" component={CharacterScreen} options={{ title: 'Персонаж' }} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}