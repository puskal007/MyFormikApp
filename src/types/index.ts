import { TextInputProps } from 'react-native';

export interface FormFieldProps {
  label: string;
  icon?: string;
  field: {
    name: string;
    onBlur: (field: string) => void;
    onChange: (field: string) => (value: string) => void;
    value: string;
  };
  form: {
    errors: { [key: string]: string };
    touched: { [key: string]: boolean };
  };
  inputProps?: TextInputProps;
}

export interface EmployeeFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  salary: string;
}

export interface SignInFormValues {
  email: string;
  password: string;
}

export interface SignUpFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}
