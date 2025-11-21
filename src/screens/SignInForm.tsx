import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { MaterialIcons } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, SignInFormValues } from '../types';
import FormField from '../components/FormField';

type SignInFormNavigationProp = StackNavigationProp<RootStackParamList, 'SignIn'>;

interface Props {
  navigation: SignInFormNavigationProp;
}

const SignInSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

const SignInForm: React.FC<Props> = ({ navigation }) => {
  const handleSubmit = (values: SignInFormValues, { resetForm }: any) => {
    console.log('Sign In Data:', values);
    Alert.alert(
      'Success',
      'Signed in successfully!',
      [{ text: 'OK', onPress: () => resetForm() }]
    );
  };

  return (
    <View style={styles.container}>
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={SignInSchema}
        onSubmit={handleSubmit}
      >
        {({ handleSubmit, isSubmitting, errors, touched, handleBlur, handleChange, values }) => (
          <View style={styles.form}>
            <FormField
              label="Email"
              icon="email"
              field={{ name: 'email', onBlur: handleBlur, onChange: handleChange, value: values.email }}
              form={{ errors, touched }}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            
            <FormField
              label="Password"
              icon="lock"
              field={{ name: 'password', onBlur: handleBlur, onChange: handleChange, value: values.password }}
              form={{ errors, touched }}
              placeholder="Enter your password"
              secureTextEntry
            />

            <TouchableOpacity
              style={styles.submitButton}
              onPress={() => handleSubmit()}
              disabled={isSubmitting}
            >
              <MaterialIcons name="login" size={20} color="white" />
              <Text style={styles.submitButtonText}>
                {isSubmitting ? 'Signing In...' : 'Sign In'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.switchFormButton}
              onPress={() => navigation.navigate('SignUp')}
            >
              <Text style={styles.switchFormText}>
                Don't have an account? Sign Up
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.backButtonText}>Back to Employee Form</Text>
            </TouchableOpacity>
          </View>
        )}
      </Formik>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
  },
  form: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    marginTop: 20,
    gap: 8,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  switchFormButton: {
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  switchFormText: {
    color: '#007AFF',
    fontSize: 14,
  },
  backButton: {
    padding: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  backButtonText: {
    color: '#666',
    fontSize: 14,
  },
});

export default SignInForm;
