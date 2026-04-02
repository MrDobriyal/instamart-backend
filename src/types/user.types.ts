export interface IUser {
  phone: string;
  name?: string;
  email?: string;
  address?: string;
  addresses?:{
street: string,
  city: string,
  pincode: string,
  isDefault: boolean,
  }
}