import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import tw from 'twrnc';
import { createTodo, updateTodo, Todo } from '../services/todoService';
import { auth } from '../config/firebase';

interface AddTodoScreenProps {
  navigation: any;
  route?: any;
}

const AddTodoScreen: React.FC<AddTodoScreenProps> = ({ navigation, route }) => {
  const todo = route?.params?.todo as Todo | undefined;
  const isEditMode = !!todo;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
      setDescription(todo.description);
    }
  }, [todo]);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title');
      return;
    }

    if (!auth.currentUser) {
      Alert.alert('Error', 'You must be logged in');
      return;
    }

    setLoading(true);
    try {
      if (isEditMode && todo) {
        await updateTodo(todo.id, { title, description });
        Alert.alert('Success', 'Todo updated successfully!', [
          { text: 'OK', onPress: () => navigation.navigate('AllTodos') },
        ]);
      } else {
        await createTodo(auth.currentUser.uid, title, description);
        Alert.alert('Success', 'Todo created successfully!');
        setTitle('');
        setDescription('');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-50`} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={tw`flex-1`}
      >
        <ScrollView
          contentContainerStyle={tw`px-6 py-6`}
          keyboardShouldPersistTaps="handled"
        >
        <View style={tw`mb-6`}>
          <Text style={tw`text-3xl font-bold text-gray-900 mb-2`}>
            {isEditMode ? 'Edit Todo' : 'Add New Todo'}
          </Text>
          <Text style={tw`text-gray-600 text-base`}>
            {isEditMode
              ? 'Update your todo details'
              : 'Create a new todo to keep track of your tasks'}
          </Text>
        </View>

        <View style={tw`mb-4`}>
          <Text style={tw`text-gray-700 mb-2 font-medium`}>Title *</Text>
          <TextInput
            style={tw`bg-white border border-gray-300 rounded-lg px-4 py-3 text-base`}
            placeholder="Enter todo title"
            value={title}
            onChangeText={setTitle}
            autoCapitalize="sentences"
          />
        </View>

        <View style={tw`mb-6`}>
          <Text style={tw`text-gray-700 mb-2 font-medium`}>Description</Text>
          <TextInput
            style={tw`bg-white border border-gray-300 rounded-lg px-4 py-3 text-base min-h-32`}
            placeholder="Enter todo description (optional)"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            autoCapitalize="sentences"
          />
        </View>

        <TouchableOpacity
          style={tw`bg-blue-600 rounded-lg py-4 mb-4`}
          onPress={handleSave}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={tw`text-white text-center font-semibold text-lg`}>
              {isEditMode ? 'Update Todo' : 'Create Todo'}
            </Text>
          )}
        </TouchableOpacity>

        {isEditMode && (
          <TouchableOpacity
            style={tw`bg-gray-300 rounded-lg py-4`}
            onPress={() => {
              setTitle('');
              setDescription('');
              navigation.navigate('AllTodos');
            }}
          >
            <Text style={tw`text-gray-700 text-center font-semibold text-lg`}>
              Cancel
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddTodoScreen;

