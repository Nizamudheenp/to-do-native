// components/TodoList.js
import React from 'react';
import { FlatList, View } from 'react-native';
import TodoItem from './TodoItem';

export default function TodoList({ todos, onDeleteTodo }) {
  return (
    <View>
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TodoItem todo={item} onDelete={onDeleteTodo} />
        )}
      />
    </View>
  );
}
