import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import tw from 'twrnc';
import { Todo, getTodos, deleteTodo, updateTodo } from '../services/todoService';
import { auth } from '../config/firebase';
import { logOut } from '../services/authService';

interface AllTodosScreenProps {
  navigation: any;
}

const AllTodosScreen: React.FC<AllTodosScreenProps> = ({ navigation }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadTodos = async () => {
    if (!auth.currentUser) return;

    try {
      const todosData = await getTodos(auth.currentUser.uid);
      setTodos(todosData);
    } catch (error: any) {
      Alert.alert('Error', error.message);
      console.log(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadTodos();
    });

    return unsubscribe;
  }, [navigation]);

  const handleDelete = (todoId: string) => {
    Alert.alert('Delete Todo', 'Are you sure you want to delete this todo?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteTodo(todoId);
            loadTodos();
          } catch (error: any) {
            Alert.alert('Error', error.message);
            console.log(error);
          }
        },
      },
    ]);
  };

  const handleToggleComplete = async (todo: Todo) => {
    try {
      await updateTodo(todo.id, { completed: !todo.completed });
      loadTodos();
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleEdit = (todo: Todo) => {
    navigation.navigate('AddTodo', { todo });
  };

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        onPress: async () => {
          try {
            await logOut();
          } catch (error: any) {
            Alert.alert('Error', error.message);
          }
        },
      },
    ]);
  };

  const renderTodoItem = ({ item }: { item: Todo }) => (
    <View
      style={tw`bg-white rounded-lg p-4 mb-3 shadow-sm border border-gray-200`}
    >
      <View style={tw`flex-row items-start justify-between mb-2`}>
        <TouchableOpacity
          style={tw`flex-1`}
          onPress={() => handleToggleComplete(item)}
        >
          <Text
            style={tw`text-lg font-semibold ${
              item.completed ? 'line-through text-gray-400' : 'text-gray-900'
            }`}
          >
            {item.title}
          </Text>
          {item.description ? (
            <Text
              style={tw`text-sm mt-1 ${
                item.completed ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              {item.description}
            </Text>
          ) : null}
        </TouchableOpacity>
        <View
          style={tw`w-5 h-5 rounded-full border-2 ${
            item.completed
              ? 'bg-green-500 border-green-500'
              : 'border-gray-300'
          } items-center justify-center`}
        >
          {item.completed && (
            <Text style={tw`text-white text-xs font-bold`}>✓</Text>
          )}
        </View>
      </View>

      <View style={tw`flex-row justify-end mt-3`}>
        <TouchableOpacity
          style={tw`bg-blue-500 px-4 py-2 rounded-lg mr-2`}
          onPress={() => handleEdit(item)}
        >
          <Text style={tw`text-white font-medium`}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={tw`bg-red-500 px-4 py-2 rounded-lg`}
          onPress={() => handleDelete(item.id)}
        >
          <Text style={tw`text-white font-medium`}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={tw`flex-1 justify-center items-center bg-gray-50`} edges={['top', 'bottom']}>
        <ActivityIndicator size="large" color="#2563eb" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-50`} edges={['top']}>
      <View style={tw`bg-white px-6 py-4 border-b border-gray-200`}>
        <View style={tw`flex-row justify-between items-center`}>
          <Text style={tw`text-2xl font-bold text-gray-900`}>My Todos</Text>
          <TouchableOpacity
            style={tw`bg-red-500 px-4 py-2 rounded-lg`}
            onPress={handleLogout}
          >
            <Text style={tw`text-white font-medium`}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

      {todos.length === 0 ? (
        <View style={tw`flex-1 justify-center items-center px-6`}>
          <Text style={tw`text-gray-400 text-lg mb-2`}>No todos yet</Text>
          <Text style={tw`text-gray-400 text-center`}>
            Tap the "Add Todo" tab to create your first todo
          </Text>
        </View>
      ) : (
        <FlatList
          data={todos}
          renderItem={renderTodoItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={tw`p-4`}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={loadTodos} />
          }
        />
      )}
    </SafeAreaView>
  );
};

export default AllTodosScreen;

