import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { onAuthStateChanged, User } from 'firebase/auth';
import { ActivityIndicator, View, Text } from 'react-native';
import tw from 'twrnc';
import { auth } from '../config/firebase';

// Screens
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import AllTodosScreen from '../screens/AllTodosScreen';
import AddTodoScreen from '../screens/AddTodoScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
};

const TodoTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#6b7280',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="AllTodos"
        component={AllTodosScreen}
        options={{
          tabBarLabel: 'All Todos',
          tabBarIcon: ({ color }) => (
            <View
              style={[
                tw`w-6 h-6 rounded-full border-2 items-center justify-center`,
                { borderColor: color },
              ]}
            >
              <View
                style={[
                  tw`w-3 h-3 rounded-full`,
                  { backgroundColor: color },
                ]}
              />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="AddTodo"
        component={AddTodoScreen}
        options={{
          tabBarLabel: 'Add Todo',
          tabBarIcon: ({ color }) => (
            <View style={tw`w-6 h-6 items-center justify-center`}>
              <Text style={{ color, fontSize: 20, fontWeight: 'bold' }}>+</Text>
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={tw`flex-1 justify-center items-center bg-gray-50`}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {user ? <TodoTabs /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default AppNavigator;

