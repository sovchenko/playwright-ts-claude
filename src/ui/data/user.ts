export interface UserData {
  name: string;
  email: string;
  password: string;
  title: 'Mr' | 'Mrs';
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobile: string;
}

export function createUser(overrides: Partial<UserData> = {}): UserData {
  const unique = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return {
    name: `QA${unique}`,
    email: `qa.${unique}@example.com`,
    password: 'P@ssw0rd!123',
    title: 'Mr',
    birthDay: '15',
    birthMonth: 'June',
    birthYear: '1990',
    firstName: 'John',
    lastName: 'Tester',
    company: 'Test Company',
    address: '1 Test Street',
    address2: 'Apartment 2',
    country: 'Canada',
    state: 'Ontario',
    city: 'Toronto',
    zipcode: 'M5V 2T6',
    mobile: '14165550123',
    ...overrides,
  };
}

export const paymentCard = {
  name: 'John Tester',
  number: '4111111111111111',
  cvc: '123',
  expiryMonth: '12',
  expiryYear: '2030',
};
