import { createStackNavigator } from "@react-navigation/stack";
import { ConstruccionResponse } from "../interfaces/construccionInterfaces";
import { HomeConstruccion } from "../screens/construccion/HomeConstruccion";
import { FormConstruccion } from "../screens/construccion/FormConstruccion";

export type RootStackParams = {
    HomeConstruccion:      undefined;
    FormConstruccion:      ConstruccionResponse | undefined;
}

export const ConstruccionNavigator = () => {

    const Stack = createStackNavigator<RootStackParams>();

    return (
        <Stack.Navigator
            initialRouteName="HomeConstruccion"
            screenOptions={{
                headerShown: false,
                headerMode: "float",
            }}
        >
            <Stack.Screen 
                name="HomeConstruccion" 
                component={ HomeConstruccion } 
                />

            <Stack.Screen 
                name="FormConstruccion" 
                component={ FormConstruccion }
                />

        </Stack.Navigator>
    );
}


