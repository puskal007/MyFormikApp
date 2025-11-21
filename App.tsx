import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StyleSheet, View } from 'react-native';
import EmployeeForm from './src/screens/EmployeeForm';
import SignInForm from './src/screens/SignInForm';
import SignUpForm from './src/screens/SignUpForm';

export type RootStackParamList = {
  EmployeeForm: undefined;
  SignIn: undefined;
  SignUp: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <View style={styles.container}>
        <Stack.Navigator initialRouteName="EmployeeForm">
          <Stack.Screen 
            name="EmployeeForm" 
            component={EmployeeForm}
            options={{ title: 'Employee Information' }}
          />
          <Stack.Screen 
            name="SignIn" 
            component={SignInForm}
            options={{ title: 'Sign In' }}
          />
          <Stack.Screen 
            name="SignUp" 
            component={SignUpForm}
            options={{ title: 'Sign Up' }}
          />
        </Stack.Navigator>
      </View>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
