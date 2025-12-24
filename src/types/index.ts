export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: any; // Firestore Timestamp
  userId: string;
}

export type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
};

export type RootTabParamList = {
  AllTodos: undefined;
  AddTodo: { todo?: Todo } | undefined;
};

