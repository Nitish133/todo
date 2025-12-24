import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { User } from 'firebase/auth';

export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Timestamp;
  userId: string;
}

export const createTodo = async (
  userId: string,
  title: string,
  description: string,
): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'todos'), {
      title,
      description,
      completed: false,
      createdAt: Timestamp.now(),
      userId,
    });
    return docRef.id;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to create todo');
  }
};

export const getTodos = async (userId: string): Promise<Todo[]> => {
  try {
    const q = query(
      collection(db, 'todos'),
      where('userId', '==', userId),
     
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Todo[];
  } catch (error: any) {
    throw new Error(error.message || 'Failed to fetch todos');
  }
};

export const updateTodo = async (
  todoId: string,
  updates: Partial<Omit<Todo, 'id' | 'userId' | 'createdAt'>>,
): Promise<void> => {
  try {
    const todoRef = doc(db, 'todos', todoId);
    await updateDoc(todoRef, updates);
  } catch (error: any) {
    throw new Error(error.message || 'Failed to update todo');
  }
};

export const deleteTodo = async (todoId: string): Promise<void> => {
  try {
    const todoRef = doc(db, 'todos', todoId);
    await deleteDoc(todoRef);
  } catch (error: any) {
    throw new Error(error.message || 'Failed to delete todo');
  }
};

