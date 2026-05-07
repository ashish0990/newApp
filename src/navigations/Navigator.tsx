import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native'
import SplashScreen from '@screens/auth/SplashScreen'
import LoginScreen from '@screens/auth/LoginScreen'
import WelcomeScreen from '@screens/auth/WelcomeScreen'
import HomeScreen from '@screens/main/HomeScreen'
import ChatScreen from '@screens/ChatScreen'


const Stack = createNativeStackNavigator()
const Navigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerShown: false,
                }}>
                <Stack.Screen name="SplashScreen" component={SplashScreen} />
                <Stack.Screen name='WelcomeScreen' component={WelcomeScreen} />
                <Stack.Screen name='LoginScreen' component={LoginScreen} />
                <Stack.Screen name='HomeScreen' component={HomeScreen} />
                <Stack.Screen name='ChatScreen' component={ChatScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default Navigator
