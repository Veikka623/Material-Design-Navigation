import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { PaperProvider } from 'react-native-paper';


import HomeScreen from './screens/HomeScreen';
import SecondScreen from './screens/Screen2';
import CustomAppBar from './components/NavBar';

const Stack = createStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="HomeScreen"
          screenOptions={{
            header: (props) => <CustomAppBar {...props} />,
          }}
        >
          <Stack.Screen 
            name="HomeScreen" 
            component={HomeScreen} 
            options={{ title: 'MDNav Screen1' }} 
          />
          <Stack.Screen 
            name="SecondScreen" 
            component={SecondScreen} 
            options={{ title: 'MDNav Screen2' }} 
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}