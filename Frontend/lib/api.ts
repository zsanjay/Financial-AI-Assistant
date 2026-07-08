const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8080/api/v1';

export type AuthResponse = {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
};

export type Customer = {
  fullName: string;
  email: string;
  password: string;
  nationality: string;
  dateOfBirth: string;
  mobileNumber: string;
};

export const NATIONALITIES = [
  'United Arab Emirates',
  'Saudi Arabia',
  'India',
  'Pakistan',
  'Bangladesh',
  'Philippines',
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'Egypt',
  'Jordan',
  'Lebanon',
  'Turkey',
  'South Africa',
  'Kenya',
  'Nigeria',
  'Singapore',
  'Malaysia',
  'Nepal',
] as const;

export type ActiveSession = {
  sessionId: string;
  userId: string;
  caseId: string;
  createdAt: string;
};

export function registerUser(input: {
  fullName: string;
  email: string;
  password: string;
  nationality: string;
  dateOfBirth: string;
  mobileCountryCode: string;
  mobileNumber: string;
}) {

  const trimmedFullName = input.fullName.trim();
  const normalizedEmail = input.email.trim().toLowerCase();
  const normalizedNationality = input.nationality.trim();
  const digitsOnlyMobile = input.mobileNumber.replace(/\D/g, '');

  if (!/^[A-Za-z ]{1,50}$/.test(trimmedFullName)) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) return null;
  if (!NATIONALITIES.includes(normalizedNationality as (typeof NATIONALITIES)[number])) return null;
  if (!/^\d{5,15}$/.test(digitsOnlyMobile)) return null;

  console.log("dateOfBirth", input.dateOfBirth);
 
  return createCustomer({
    fullName: trimmedFullName,
    email: normalizedEmail,
    password: input.password,
    nationality: normalizedNationality,
    dateOfBirth: input.dateOfBirth,
    mobileNumber: `${input.mobileCountryCode} ${digitsOnlyMobile}`.trim(),
  });
}

export async function login(input: {
  email: string;
  password: string;
}): Promise<AuthResponse | null> {

  const normalizedEmail = input.email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) return null;
 
  return customerLogin({
    email: normalizedEmail,
    password: input.password
  });
}


export function findRegisteredUserByEmail(email: string) {

  try {

  } catch {
    return null;
  }
}


export function loginWithPasskey(email: string) {
  const user = findRegisteredUserByEmail(email);
  if (!user) return null;
  return user;
}

async function createCustomer(customer: Customer) {

  const response = await fetch(`${API_BASE_URL}/customers`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    fullName: customer.fullName,
    email: customer.email,
    password: customer.password,
    nationality: customer.nationality,
    dateOfBirth: customer.dateOfBirth,
    mobileNumber: customer.mobileNumber
  }),
});

if (!response.ok) {
  throw new Error(await response.text());
}

  return await response.json();
}

async function customerLogin(credentials: {
  email: string;
  password: string;
}): Promise<AuthResponse> {

  const response = await fetch(`${API_BASE_URL}/auth/login`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: credentials.email,
    password: credentials.password
  }),
});

if (!response.ok) {
  throw new Error(await response.text());
}

  return await response.json();
}

export async function getDocuments(caseId: string) {

 const response = await fetch(`${API_BASE_URL}/cases/${caseId}/documents`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`Failed to fetch documents for case ${caseId}`);
    }
    return response.json();
  });

 const uploadedDocuments : any = [];

for (const doc of response) {
  uploadedDocuments.push({
    label: doc.fileName,
    value: doc.documentType,
    status: 'success' as const,
  });
}

  return uploadedDocuments;
}

export async function chatWithAssistant(sessionId: string, message: string) {

  const response = await fetch(`${API_BASE_URL}/chat/sessions/${sessionId}/messages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Session-ID': sessionId,
    },
    body: JSON.stringify({
      message: message
    }),
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return await response.json();
}

export async function createNewSession(caseId: string, title: string) {

  const response = await fetch(`${API_BASE_URL}/cases/${caseId}/chat/sessions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: title
    }),
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return await response.json();
}
