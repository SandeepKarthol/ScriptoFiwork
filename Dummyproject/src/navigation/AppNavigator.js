import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import NotesListScreen from '../screens/NotesListScreen';
import {useSelector} from 'react-redux';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const user = useSelector(s => s.auth.user);

  return (
    <Stack.Navigator
      screenOptions={{headerTitleAlign: 'center'}}
      initialRouteName={user ? 'NotesList' : 'Login'}>
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{title: 'Login'}}
      />
      <Stack.Screen
        name="NotesList"
        component={NotesListScreen}
        options={{title: 'Notes'}}
      />
    </Stack.Navigator>
  );
}
