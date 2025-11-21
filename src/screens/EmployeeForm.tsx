import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { MaterialIcons } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, EmployeeFormValues } from '../types';
import FormField from '../components/FormField';

type EmployeeFormNavigationProp = StackNavigationProp<RootStackParamList, 'EmployeeForm'>;

interface Props {
  navigation: EmployeeFormNavigationProp;
}

const EmployeeSchema = Yup.object().shape({
  firstName: Yup.string()
    .min(2, 'Too Short!')
    .max(50, 'Too Long!')
    .required('First name is required'),
  lastName: Yup.string()
    .min(2, 'Too Short!')
    .max(50, 'Too Long!')
    .required('Last name is required'),
  email: Yup.string()
    .email('Invalid email')
    .required('Email is required'),
  phone: Yup.string()
    .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits')
    .required('Phone number is required'),
  department: Yup.string()
    .required('Department is required'),
  position: Yup.string()
    .required('Position is required'),
  salary: Yup.number()
    .typeError('Salary must be a number')
    .positive('Salary must be positive')
    .required('Salary is required'),
});

const EmployeeForm: React.FC<Props> = ({ navigation }) => {
  const handleSubmit = (values: EmployeeFormValues, { resetForm }: any) => {
    console.log('Employee Data:', values);
    Alert.alert(
      'Success',
      'Employee information submitted successfully!',
      [{ text: 'OK', onPress: () => resetForm() }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Formik
        initialValues={{
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          department: '',
          position: '',
          salary: '',
        }}
        validationSchema={EmployeeSchema}
        onSubmit={handleSubmit}
      >
        {({ handleSubmit, isSubmitting, errors, touched, handleBlur, handleChange, values }) => (
          <View style={styles.form}>
            <FormField
              label="First Name"
              icon="person"
              field={{ name: 'firstName', onBlur: handleBlur, onChange: handleChange, value: values.firstName }}
              form={{ errors, touched }}
              placeholder="Enter first name"
              autoCapitalize="words"
            />
            
            <FormField
              label="Last Name"
              icon="person-outline"
              field={{ name: 'lastName', onBlur: handleBlur, onChange: handleChange, value: values.lastName }}
              form={{ errors, touched }}
              placeholder="Enter last name"
              autoCapitalize="words"
            />
            
            <FormField
              label="Email"
              icon="email"
              field={{ name: 'email', onBlur: handleBlur, onChange: handleChange, value: values.email }}
              form={{ errors, touched }}
              placeholder="Enter email address"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            
            <FormField
              label="Phone"
              icon="phone"
              field={{ name: 'phone', onBlur: handleBlur, onChange: handleChange, value: values.phone }}
              form={{ errors, touched }}
              placeholder="Enter phone number"
              keyboardType="phone-pad"
            />
            
            <FormField
              label="Department"
              icon="business"
              field={{ name: 'department', onBlur: handleBlur, onChange: handleChange, value: values.department }}
              form={{ errors, touched }}
              placeholder="Enter department"
              autoCapitalize="words"
            />
            
            <FormField
              label="Position"
              icon="work"
              field={{ name: 'position', onBlur: handleBlur, onChange: handleChange, value: values.position }}
              form={{ errors, touched }}
              placeholder="Enter position"
              autoCapitalize="words"
            />
            
            <FormField
              label="Salary"
              icon="attach-money"
              field={{ name: 'salary', onBlur: handleBlur, onChange: handleChange, value: values.salary }}
              form={{ errors, touched }}
              placeholder="Enter salary"
              keyboardType="numeric"
            />

            <TouchableOpacity
              style={styles.submitButton}
              onPress={() => handleSubmit()}
              disabled={isSubmitting}
            >
              <MaterialIcons name="save" size={20} color="white" />
              <Text style={styles.submitButtonText}>
                {isSubmitting ? 'Submitting...' : 'Submit Employee Info'}
              </Text>
            </TouchableOpacity>

            <View style={styles.navigationButtons}>
              <TouchableOpacity
                style={[styles.navButton, styles.signInButton]}
                onPress={() => navigation.navigate('SignIn')}
              >
                <Text style={styles.navButtonText}>Go to Sign In</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.navButton, styles.signUpButton]}
                onPress={() => navigation.navigate('SignUp')}
              >
                <Text style={styles.navButtonText}>Go to Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Formik>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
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
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 10,
  },
  navButton: {
    flex: 1,
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  signInButton: {
    backgroundColor: '#34C759',
  },
  signUpButton: {
    backgroundColor: '#FF9500',
  },
  navButtonText: {
    color: 'white',
    fontWeight: '500',
  },
});

export default EmployeeForm;
