import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function TodoItem({ todo, onDelete }) {
  return (
    <View style={styles.itemContainer}>
      <Text style={styles.itemText}>{todo.text}</Text>
      <Button title="Delete" color="red" onPress={() => onDelete(todo.id)} />
    </View>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  itemText: {
    fontSize: 16,
  },
});
