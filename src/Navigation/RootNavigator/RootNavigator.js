
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


import SplashScreen from "../../Screens/SplashScreen/SplashScreen";
import Login from "../../Screens/Auth/LoginScreen/Login";
import Signup from "../../Screens/Auth/SignupScreen/Signup";
import Dashboard from "../../Screens/Main/Dashboard/Dashboard";
import AddsList from "../../Screens/Main/AddsList/AddsList";
import ChannelsList from "../../Screens/Main/ChannelsList/ChannelList";
import AddDetailsView from '../../Screens/Main/AddDetailsView/AddDetailsView';
import CreateAdd from '../../Screens/Main/CreateAdd/CreateAdd';
import TemplateAdScreen from '../../Screens/Main/TemplateAdScreen/TemplateAdScreen';
import DeleteUserScreen from '../../Screens/Main/DeleteUser/DeleteUser';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {

    return (

        <NavigationContainer>
            <Stack.Navigator initialRouteName="SplashScreen">

                <Stack.Screen name="SplashScreen" component={SplashScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
                <Stack.Screen name="Signup" component={Signup} options={{ headerShown: false }} />
                <Stack.Screen name="Dashboard" component={Dashboard} options={{ headerShown: false }} />
                <Stack.Screen name="AddsList" component={AddsList} options={{ headerShown: false }} />
                <Stack.Screen name="AddDetailsView" component={AddDetailsView} options={{ headerShown: false }} />
                <Stack.Screen name="ChannelsList" component={ChannelsList} options={{ headerShown: false }} />
                <Stack.Screen name="CreateAdd" component={CreateAdd} options={{ headerShown: false }} />   
                <Stack.Screen name="TemplateAdScreen" component={TemplateAdScreen} options={{ headerShown: false }} />  
                <Stack.Screen name="DeleteUserScreen" component={DeleteUserScreen} options={{ headerShown: false }} />  

            </Stack.Navigator>
        </NavigationContainer>

    )
}

export default RootNavigator


