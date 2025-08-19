import React from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';

import NameInput from '../src/name';
import CustomButton from '../Button/Custombutton';

const UpperView = ({  name,  setName,  email,  setEmail,  password,  setPassword,  onSignUp,
  loading
}) => {
  return (
    <View style={styles.upperView}>
      <View style={styles.inputContainer}>
        <NameInput
          name={name}
          setName={setName}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
        />
        
        {loading ? (
          <ActivityIndicator 
            size="large" 
            color="green" 
            style={styles.loader}
          />
        ) : (
          <CustomButton
            title="Sign Up"
            onPress={onSignUp}
            style={styles.signUpButton}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  upperView: {
    flex: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'darkgray',
    paddingVertical: 20,
  },
  inputContainer: {
    width: '85%',
    alignItems: 'center',
  },
  signUpButton: {
    marginTop: 20,
  },
  loader: {
    marginTop: 20,
  },
});

export default UpperView;