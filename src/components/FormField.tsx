import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { FormFieldProps } from '../types';

const FormField: React.FC<FormFieldProps> = ({
  label,
  icon,
  field: { name, onBlur, onChange, value },
  form: { errors, touched },
  ...inputProps
}) => {
  const hasError = errors[name] && touched[name];

  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputContainer, hasError && styles.errorContainer]}>
        {icon && (
          <MaterialIcons 
            name={icon as any} 
            size={20} 
            color="#666" 
            style={styles.icon} 
          />
        )}
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChange(name)}
          onBlur={onBlur(name)}
          {...inputProps}
        />
      </View>
      {hasError && <Text style={styles.errorText}>{errors[name]}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  fieldContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: 'white',
    paddingHorizontal: 12,
  },
  errorContainer: {
    borderColor: '#ff3b30',
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 14,
    marginTop: 4,
  },
});

export default FormField;
