import { createStackNavigator } from "@react-navigation/stack";
import { EmpresaResponse } from "../interfaces/empresaInterfaces";
import { HomeEmpresa } from "../screens/empresa/HomeEmpresa";
import { FormEmpresa } from "../screens/empresa/FormEmpresa";

export type RootStackParams = {
    HomeEmpresa:      undefined;
    FormEmpresa:      EmpresaResponse | undefined;
}

export const EmpresaNavigator = () => {

    const Stack = createStackNavigator<RootStackParams>();

    return (
        <Stack.Navigator
            initialRouteName="HomeEmpresa"
            screenOptions={{
                headerShown: false,
                headerMode: "float",
            }}
        >
            <Stack.Screen 
                name="HomeEmpresa" 
                component={ HomeEmpresa } 
                />

            <Stack.Screen 
                name="FormEmpresa" 
                component={ FormEmpresa }
                />

        </Stack.Navigator>
    );
}


