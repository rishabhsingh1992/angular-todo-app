export interface Auth {}

export interface SignIn {
  email: string;
  password: string;
}

export interface SignUp {
  firstName: string;
  surName: string | null;
  gender: string;
  email: string;
  password: string;
  phoneNumber: string;
}
