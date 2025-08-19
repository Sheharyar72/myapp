import React, { useState } from 'react';
import { StyleSheet, View, StatusBar } from 'react-native';
// Correct import paths - make sure file names match exactly
import UpperView from './sections/Upperview';
import LowerView from './sections/Lowerview';

export default function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      <UpperView
        name={name}
        setName={setName}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
      />

      <LowerView />

      <StatusBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'blue',
  },
});