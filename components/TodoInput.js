import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function TodoInput({ onAddTodo }) {
  const [text, setText] = useState('');

  const handleAdd = () => {
    onAddTodo(text);
    setText(''); 
  };

  return (
    <View style={styles.inputContainer}>
      <TextInput
        placeholder="Enter a new task..."
        style={styles.input}
        value={text}
        onChangeText={setText}
      />
      <Button title="Add" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginRight: 10,
    paddingHorizontal: 10,
  },
});
