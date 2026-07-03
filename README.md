



Login Screen Document
1. Project Setup
bash
npx create-expo-app LoginValidationApp
cd LoginValidationApp
npm install axios
npm install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
TextInput is the core component for form input, ActivityIndicator shows loading, and React Navigation is used for moving to the next screen after login.

2. Folder Structure
bash
LoginValidationApp/
  App.js
  src/
    api/
      api.js
    navigation/
      RootNavigator.js
      AuthStack.js
      AppStack.js
    screens/
      LoginScreen.js
      HomeScreen.js
3. Source Files
App.js

src/api/api.js

src/navigation/RootNavigator.js

src/navigation/AuthStack.js

src/navigation/AppStack.js

src/screens/LoginScreen.js

src/screens/HomeScreen.js

4. src/api/api.js
js
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://your-api-url.com',
});

export default api;
5. App.js
js
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {loggedIn ? (
          <Stack.Screen name="Home">
            {() => <HomeScreen />}
          </Stack.Screen>
        ) : (
          <Stack.Screen name="Login">
            {() => <LoginScreen onLoginSuccess={() => setLoggedIn(true)} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
6. src/screens/LoginScreen.js
js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import api from '../api/api';

export default function LoginScreen({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateEmail = (value) => {
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!value.trim()) return 'Email is required';
    if (!emailRegex.test(value)) return 'Enter valid email';
    return '';
  };

  const validatePassword = (value) => {
    if (!value.trim()) return 'Password is required';
    if (value.length < 6) return 'Password must be at least 6 characters';
    return '';
  };

  const handleLogin = async () => {
    const e1 = validateEmail(email);
    const e2 = validatePassword(password);

    setEmailError(e1);
    setPasswordError(e2);
    setApiError('');

    if (e1 || e2) return;

    try {
      setLoading(true);
      const res = await api.post('/login', { email, password });
      if (res.data?.token) {
        onLoginSuccess();
      } else {
        setApiError('Login failed');
      }
    } catch (err) {
      setApiError(err?.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          setEmailError(validateEmail(text));
        }}
        autoCapitalize="none"
        keyboardType="email-address"
        style={styles.input}
      />
      {emailError ? <Text style={styles.error}>{emailError}</Text> : null}

      <View style={styles.passwordRow}>
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setPasswordError(validatePassword(text));
          }}
          secureTextEntry={!showPassword}
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Text style={styles.showHide}>{showPassword ? 'Hide' : 'Show'}</Text>
        </TouchableOpacity>
      </View>
      {passwordError ? <Text style={styles.error}>{passwordError}</Text> : null}

      {apiError ? <Text style={styles.apiError}>{apiError}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Login</Text>}
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
    marginBottom: 6,
  },
  error: { color: 'red', marginBottom: 10 },
  apiError: { color: 'red', textAlign: 'center', marginBottom: 10 },
  button: {
    backgroundColor: '#007bff',
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  passwordRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  showHide: { color: '#007bff', fontWeight: 'bold' },
});
7. src/screens/HomeScreen.js
js
import React from 'react';
import { View, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Login Success</Text>
    </View>
  );
}
8. Run Command
bash
npx expo start
9. Flow
User enters email and password.

Validation checks run for both fields.

Password can be shown or hidden.

Login button shows loading indicator during API call.

API returns token or success response.

On success, navigate to Home screen.

On failure, show error message.

10. Interview Line
You can say:

“I built a login screen with email and password validation, password show/hide, loading indication, API login, error handling, and navigation after success.”



final projects

1. Project Setup
bash
npx create-expo-app EmployeeAuthApp
cd EmployeeAuthApp
npm install firebase
npm install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
Expo documents Firebase as a supported integration path, and React Navigation is commonly used to switch between auth and app screens.

2. Folder Structure
bash
EmployeeAuthApp/
  App.js
  firebaseConfig.js
  src/
    navigation/
      RootNavigator.js
      AuthStack.js
      AppStack.js
    screens/
      LoginScreen.js
      RegisterScreen.js
      EmployeeScreen.js
    services/
      authService.js
      employeeService.js
    components/
      EmployeeForm.js
      EmployeeItem.js
3. Source Files
App.js

firebaseConfig.js

src/navigation/RootNavigator.js

src/navigation/AuthStack.js

src/navigation/AppStack.js

src/screens/RegisterScreen.js

src/screens/LoginScreen.js

src/screens/EmployeeScreen.js

src/services/authService.js

src/services/employeeService.js

src/components/EmployeeForm.js

src/components/EmployeeItem.js

4. firebaseConfig.js
js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_AUTH_DOMAIN',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_STORAGE_BUCKET',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
5. App.js
js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './src/navigation/RootNavigator';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
}
6. src/services/authService.js
js
import { auth } from '../../firebaseConfig';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';

export const registerUser = async (email, password) => {
  return await createUserWithEmailAndPassword(auth, email, password);
};

export const loginUser = async (email, password) => {
  return await signInWithEmailAndPassword(auth, email, password);
};

export const logoutUser = async () => {
  return await signOut(auth);
};

export const observeAuth = (callback) => {
  return onAuthStateChanged(auth, callback);
};
7. src/services/employeeService.js
js
import { db } from '../../firebaseConfig';
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';

const employeeRef = collection(db, 'employees');

export const addEmployee = async (employee) => {
  return await addDoc(employeeRef, employee);
};

export const getEmployees = async () => {
  const snapshot = await getDocs(employeeRef);
  return snapshot.docs.map((docItem) => ({
    id: docItem.id,
    ...docItem.data(),
  }));
};

export const updateEmployee = async (id, employee) => {
  const employeeDoc = doc(db, 'employees', id);
  return await updateDoc(employeeDoc, employee);
};

export const deleteEmployee = async (id) => {
  const employeeDoc = doc(db, 'employees', id);
  return await deleteDoc(employeeDoc);
};
Firestore stores employee records as documents inside the employees collection, using addDoc, getDocs, updateDoc, and deleteDoc.

8. src/navigation/RootNavigator.js
js
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { observeAuth } from '../services/authService';
import AuthStack from './AuthStack';
import AppStack from './AppStack';

export default function RootNavigator() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = observeAuth((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return user ? <AppStack /> : <AuthStack />;
}
9. src/navigation/AuthStack.js
js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}
10. src/navigation/AppStack.js
js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import EmployeeScreen from '../screens/EmployeeScreen';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Employees" component={EmployeeScreen} />
    </Stack.Navigator>
  );
}
11. src/screens/RegisterScreen.js
js
import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import { registerUser } from '../services/authService';

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (value) => /^\S+@\S+\.\S+$/.test(value);
  const validatePassword = (value) => value.length >= 6;

  const onRegister = async () => {
    try {
      setError('');

      if (!validateEmail(email)) {
        setError('Enter valid email');
        return;
      }

      if (!validatePassword(password)) {
        setError('Password must be at least 6 characters');
        return;
      }

      await registerUser(email, password);
      navigation.navigate('Login');
    } catch (e) {
      setError(e.message || 'Registration failed');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title="Register" onPress={onRegister} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, marginBottom: 20, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  error: { color: 'red', marginBottom: 10 },
});
12. src/screens/LoginScreen.js
js
import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import { loginUser } from '../services/authService';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (value) => /^\S+@\S+\.\S+$/.test(value);
  const validatePassword = (value) => value.length >= 6;

  const onLogin = async () => {
    try {
      setError('');

      if (!validateEmail(email)) {
        setError('Enter valid email');
        return;
      }

      if (!validatePassword(password)) {
        setError('Password must be at least 6 characters');
        return;
      }

      await loginUser(email, password);
    } catch (e) {
      setError(e.message || 'Login failed');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title="Login" onPress={onLogin} />
      <Text style={styles.link} onPress={() => navigation.navigate('Register')}>
        Go to Register
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, marginBottom: 20, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  error: { color: 'red', marginBottom: 10 },
  link: { marginTop: 16, textAlign: 'center', color: 'blue' },
});
13. src/components/EmployeeForm.js
js
import React from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function EmployeeForm({
  name,
  setName,
  role,
  setRole,
  onSave,
  isEditing,
}) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Employee Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Employee Role"
        value={role}
        onChangeText={setRole}
        style={styles.input}
      />
      <Button title={isEditing ? 'Update' : 'Add'} onPress={onSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, gap: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 45,
  },
});
14. src/components/EmployeeItem.js
js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function EmployeeItem({ item, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.name}>{item.name}</Text>
        <Text>{item.role}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onEdit(item.id)}>
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(item.id)}>
          <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    marginHorizontal: 12,
    marginBottom: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: { fontSize: 16, fontWeight: 'bold' },
  actions: { flexDirection: 'row', gap: 16 },
  edit: { color: 'blue' },
  delete: { color: 'red' },
});
15. src/screens/EmployeeScreen.js
js
import React, { useEffect, useState } from 'react';
import { View, FlatList, Alert, Text, StyleSheet, Button } from 'react-native';
import { addEmployee, getEmployees, updateEmployee, deleteEmployee } from '../services/employeeService';
import EmployeeForm from '../components/EmployeeForm';
import EmployeeItem from '../components/EmployeeItem';
import { logoutUser } from '../services/authService';

export default function EmployeeScreen() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const data = await getEmployees();
      setEmployees(data);
    } catch (e) {
      setEmployees([]);
    }
  };

  const onSave = async () => {
    if (!name.trim() || !role.trim()) return;

    try {
      if (editId) {
        await updateEmployee(editId, { name, role });
        setEditId(null);
      } else {
        await addEmployee({ name, role });
      }

      setName('');
      setRole('');
      await loadEmployees();
    } catch (e) {
      console.log(e);
    }
  };

  const onEdit = (id) => {
    const emp = employees.find((item) => item.id === id);
    if (emp) {
      setName(emp.name);
      setRole(emp.role);
      setEditId(id);
    }
  };

  const onDelete = (id) => {
    Alert.alert('Delete Employee', 'Are you sure?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteEmployee(id);
          await loadEmployees();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Employee CRUD</Text>

      <EmployeeForm
        name={name}
        setName={setName}
        role={role}
        setRole={setRole}
        onSave={onSave}
        isEditing={editId !== null}
      />

      <Button title="Logout" onPress={logoutUser} />

      <FlatList
        data={employees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EmployeeItem item={item} onEdit={onEdit} onDelete={onDelete} />
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 30 }}>
            No employees added
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 20 },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
});
16. Run Command
bash
npx expo start
17. What this project does
User registers with email and password.

Firebase Auth stores login credentials securely.

User logs in.

After login, the app shows employee CRUD screen.

Employee data is stored in Firestore.

Employee records can be added, updated, deleted, and viewed.

Logout returns to auth flow.

18. Interview Line
You can say:

“I built a complete Expo app using Firebase Authentication for registration and login, and Firestore for employee CRUD. The app uses protected navigation, so only authenticated users can access the employee management screen.”

222222222222222222222222222222222222222
2.login + api intigration

1) Create project
bash
npx react-native init LoginApp
cd LoginApp
React Navigation auth flows typically start from a fresh app with separate login and main screens.

2) Install packages
bash
npm install axios @react-native-async-storage/async-storage
npm install @react-navigation/native @react-navigation/native-stack
npm install react-native-screens react-native-safe-area-context
cd ios && pod install && cd ..
AsyncStorage is used for token storage, and React Navigation is used for auth flow routing.

3) Folder structure
bash
LoginApp/
  App.js
  src/
    api/
      api.js
      auth.js
    context/
      AuthContext.js
    navigation/
      AuthStack.js
      AppStack.js
    screens/
      LoginScreen.js
      HomeScreen.js
    components/
      InputField.js
      Button.js
    utils/
      validators.js
4) Source files to create
App.js

src/context/AuthContext.js

src/api/api.js

src/api/auth.js

src/navigation/AuthStack.js

src/navigation/AppStack.js

src/screens/LoginScreen.js

src/screens/HomeScreen.js

src/components/InputField.js

src/components/Button.js

src/utils/validators.js

5) Run commands
Android
bash
npx react-native run-android
iOS
bash
npx react-native run-ios
6) Minimum flow
LoginScreen sends email/password to API.

API returns token.

Save token in AsyncStorage.

If token exists, show AppStack.

If token does not exist, show AuthStack.

7) What each file does
App.js → root navigation.

AuthContext.js → login/logout state.

api.js → axios instance and token header.

auth.js → login API function.

LoginScreen.js → form + submit.

HomeScreen.js → protected screen after login.

AuthStack.js → login routes.

AppStack.js → home routes.

8) Coding-round order
Create project.

Install packages.

Make folder structure.

Create AuthContext.

Create axios API file.

Create login screen.

Create navigation stacks.

Wrap app with context and navigation.

Run app.

If you want, I can give you the exact code for each file in the same step-by-step order.

yes mainly want those code files

Here are the main code files you need for a full React Native login + API integration project. The auth-flow pattern is to keep login state in a context, store the token in AsyncStorage, and switch between auth and app stacks based on whether a token exists.

1) App.js
js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './src/context/AuthContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}
2) src/context/AuthContext.js
js
import React, { createContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginRequest } from '../api/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadToken = async () => {
      const savedToken = await AsyncStorage.getItem('token');
      if (savedToken) setToken(savedToken);
      setLoading(false);
    };
    loadToken();
  }, []);

  const signIn = async (email, password) => {
    const res = await loginRequest(email, password);
    await AsyncStorage.setItem('token', res.token);
    setToken(res.token);
  };

  const signOut = async () => {
    await AsyncStorage.removeItem('token');
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
3) src/api/api.js
js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const api = axios.create({
  baseURL: 'https://your-api-url.com',
});

api.interceptors.request.use(async config => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
4) src/api/auth.js
js
import api from './api';

export const loginRequest = async (email, password) => {
  const res = await api.post('/login', { email, password });
  return res.data;
};
5) src/navigation/RootNavigator.js
js
import React, { useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import AuthStack from './AuthStack';
import AppStack from './AppStack';

export default function RootNavigator() {
  const { token, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return token ? <AppStack /> : <AuthStack />;
}
6) src/navigation/AuthStack.js
js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
}
7) src/navigation/AppStack.js
js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
    </Stack.Navigator>
  );
}
8) src/screens/LoginScreen.js
js
import React, { useContext, useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen() {
  const { signIn } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const onLogin = async () => {
    try {
      setError('');
      await signIn(email, password);
    } catch (e) {
      setError('Login failed');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title="Login" onPress={onLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  input: { borderWidth: 1, marginBottom: 12, padding: 10, borderRadius: 8 },
  error: { color: 'red', marginBottom: 10 },
});
9) src/screens/HomeScreen.js
js
import React, { useContext } from 'react';
import { View, Text, Button } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function HomeScreen() {
  const { signOut } = useContext(AuthContext);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home Screen</Text>
      <Button title="Logout" onPress={signOut} />
    </View>
  );
}
10) Run commands
bash
npx react-native init LoginApp
cd LoginApp
npm install axios @react-native-async-storage/async-storage
npm install @react-navigation/native @react-navigation/native-stack
npm install react-native-screens react-native-safe-area-context
cd ios && pod install && cd ..
npx react-native run-android
11) Folder structure
bash
LoginApp/
  App.js
  src/
    api/
      api.js
      auth.js
    context/
      AuthContext.js
    navigation/
      RootNavigator.js
      AuthStack.js
      AppStack.js
    screens/
      LoginScreen.js
      HomeScreen.js
If you want, I can give you the same files in Expo version too.






expo verison
1) Create Expo app
bash
npx create-expo-app LoginApp
cd LoginApp
2) Install packages
bash
npm install axios @react-native-async-storage/async-storage
npm install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
Expo auth guidance and React Navigation auth flows commonly use this setup for login screens and protected routes.

3) Folder structure
bash
LoginApp/
  App.js
  src/
    api/
      api.js
      auth.js
    context/
      AuthContext.js
    navigation/
      RootNavigator.js
      AuthStack.js
      AppStack.js
    screens/
      LoginScreen.js
      HomeScreen.js
4) App.js
js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './src/context/AuthContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}
5) src/context/AuthContext.js
js
import React, { createContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginRequest } from '../api/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restoreToken = async () => {
      const savedToken = await AsyncStorage.getItem('token');
      if (savedToken) setToken(savedToken);
      setLoading(false);
    };
    restoreToken();
  }, []);

  const signIn = async (email, password) => {
    const res = await loginRequest(email, password);
    await AsyncStorage.setItem('token', res.token);
    setToken(res.token);
  };

  const signOut = async () => {
    await AsyncStorage.removeItem('token');
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
6) src/api/api.js
js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const api = axios.create({
  baseURL: 'https://your-api-url.com',
});

api.interceptors.request.use(async config => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
7) src/api/auth.js
js
import api from './api';

export const loginRequest = async (email, password) => {
  const res = await api.post('/login', { email, password });
  return res.data;
};
8) src/navigation/RootNavigator.js
js
import React, { useContext } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import AuthStack from './AuthStack';
import AppStack from './AppStack';

export default function RootNavigator() {
  const { token, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return token ? <AppStack /> : <AuthStack />;
}
9) src/navigation/AuthStack.js
js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
}
10) src/navigation/AppStack.js
js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
    </Stack.Navigator>
  );
}
11) src/screens/LoginScreen.js
js
import React, { useContext, useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen() {
  const { signIn } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const onLogin = async () => {
    try {
      setError('');
      await signIn(email, password);
    } catch (e) {
      setError('Login failed');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title="Login" onPress={onLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, marginBottom: 20, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  error: { color: 'red', marginBottom: 10 },
});
12) src/screens/HomeScreen.js
js
import React, { useContext } from 'react';
import { View, Text, Button } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function HomeScreen() {
  const { signOut } = useContext(AuthContext);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home Screen</Text>
      <Button title="Logout" onPress={signOut} />
    </View>
  );
}
13) Run the app
bash
npx expo start
14) What this does
Login screen posts email/password to API.

API returns token.

Token is stored in AsyncStorage.

Auth context keeps login state.

Root navigator shows login or home based on token.


Yes — here is the step-by-step React Native user list project with FlatList + search + pull to refresh, plus the code files you need. FlatList supports list rendering, and pull-to-refresh is handled through refreshing and onRefresh props.

1) Create Expo project
bash
npx create-expo-app UserListApp
cd UserListApp
2) Install packages
bash
npm install axios
You do not need extra packages for FlatList search and pull-to-refresh because React Native already provides FlatList, TextInput, and RefreshControl.

3) Folder structure
bash
UserListApp/
  App.js
  src/
    api/
      api.js
    screens/
      UserListScreen.js
    components/
      SearchBar.js
      UserCard.js
4) Source files to create
App.js

src/api/api.js

src/screens/UserListScreen.js

src/components/SearchBar.js

src/components/UserCard.js

5) App.js
js
import React from 'react';
import { SafeAreaView } from 'react-native';
import UserListScreen from './src/screens/UserListScreen';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <UserListScreen />
    </SafeAreaView>
  );
}
6) src/api/api.js
js
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
});

export default api;
7) src/components/SearchBar.js
js
import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

export default function SearchBar({ value, onChangeText }) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search users..."
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 45,
  },
});
8) src/components/UserCard.js
js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function UserCard({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text>{item.email}</Text>
      <Text>{item.phone}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    marginHorizontal: 12,
    marginBottom: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  name: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
});
9) src/screens/UserListScreen.js
js
import React, { useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator, Text, RefreshControl } from 'react-native';
import api from '../api/api';
import SearchBar from '../components/SearchBar';
import UserCard from '../components/UserCard';

export default function UserListScreen() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
      setFilteredUsers(res.data);
    } catch (e) {
      setUsers([]);
      setFilteredUsers([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSearch = (text) => {
    setSearch(text);
    if (text.trim() === '') {
      setFilteredUsers(users);
    } else {
      const lower = text.toLowerCase();
      const result = users.filter(
        item =>
          item.name.toLowerCase().includes(lower) ||
          item.email.toLowerCase().includes(lower)
      );
      setFilteredUsers(result);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchUsers();
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <SearchBar value={search} onChangeText={handleSearch} />
      {filteredUsers.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 20 }}>No users found</Text>
      ) : (
        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <UserCard item={item} />}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </View>
  );
}
10) Run command
bash
npx expo start
11) How it works
fetchUsers() gets the user list from API.

TextInput filters the list by name or email.

RefreshControl enables pull-to-refresh on the list.

FlatList renders items efficiently.

12) Interview explanation
You can say:

“I built a user list screen using FlatList. I fetched data from an API, stored it in state, filtered it using a search bar, and added pull-to-refresh using RefreshControl.”

Would you like me to give you the same project with Login + User List combined in one Expo app?

Combined Expo Project Document
1. Project Setup
bash
npx create-expo-app LoginUserListApp
cd LoginUserListApp
npm install axios @react-native-async-storage/async-storage
npm install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
This setup uses React Navigation for auth flow, AsyncStorage for token storage, and FlatList for the user list.

2. Folder Structure
bash
LoginUserListApp/
  App.js
  src/
    api/
      api.js
      auth.js
      users.js
    context/
      AuthContext.js
    navigation/
      RootNavigator.js
      AuthStack.js
      AppStack.js
    screens/
      LoginScreen.js
      UserListScreen.js
    components/
      SearchBar.js
      UserCard.js
3. Source Files
App.js

src/context/AuthContext.js

src/api/api.js

src/api/auth.js

src/api/users.js

src/navigation/RootNavigator.js

src/navigation/AuthStack.js

src/navigation/AppStack.js

src/screens/LoginScreen.js

src/screens/UserListScreen.js

src/components/SearchBar.js

src/components/UserCard.js

4. App.js
js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './src/context/AuthContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}
5. src/context/AuthContext.js
js
import React, { createContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginRequest } from '../api/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restoreToken = async () => {
      const savedToken = await AsyncStorage.getItem('token');
      if (savedToken) setToken(savedToken);
      setLoading(false);
    };
    restoreToken();
  }, []);

  const signIn = async (email, password) => {
    const res = await loginRequest(email, password);
    await AsyncStorage.setItem('token', res.token);
    setToken(res.token);
  };

  const signOut = async () => {
    await AsyncStorage.removeItem('token');
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
6. src/api/api.js
js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const api = axios.create({
  baseURL: 'https://your-api-url.com',
});

api.interceptors.request.use(async config => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
7. src/api/auth.js
js
import api from './api';

export const loginRequest = async (email, password) => {
  const res = await api.post('/login', { email, password });
  return res.data;
};
8. src/api/users.js
js
import api from './api';

export const fetchUsers = async () => {
  const res = await api.get('/users');
  return res.data;
};
9. src/navigation/RootNavigator.js
js
import React, { useContext } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import AuthStack from './AuthStack';
import AppStack from './AppStack';

export default function RootNavigator() {
  const { token, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return token ? <AppStack /> : <AuthStack />;
}
10. src/navigation/AuthStack.js
js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
}
11. src/navigation/AppStack.js
js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import UserListScreen from '../screens/UserListScreen';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Users" component={UserListScreen} />
    </Stack.Navigator>
  );
}
12. src/screens/LoginScreen.js
js
import React, { useContext, useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen() {
  const { signIn } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const onLogin = async () => {
    try {
      setError('');
      await signIn(email, password);
    } catch (e) {
      setError('Login failed');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title="Login" onPress={onLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, marginBottom: 20, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  error: { color: 'red', marginBottom: 10 },
});
13. src/components/SearchBar.js
js
import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

export default function SearchBar({ value, onChangeText }) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search users..."
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 45,
  },
});
14. src/components/UserCard.js
js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function UserCard({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text>{item.email}</Text>
      <Text>{item.phone}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    marginHorizontal: 12,
    marginBottom: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  name: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
});
15. src/screens/UserListScreen.js
js
import React, { useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator, Text, RefreshControl } from 'react-native';
import { fetchUsers } from '../api/users';
import SearchBar from '../components/SearchBar';
import UserCard from '../components/UserCard';

export default function UserListScreen() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadUsers = async () => {
    try {
      const data = await fetchUsers();
      setUsers(data);
      setFilteredUsers(data);
    } catch (e) {
      setUsers([]);
      setFilteredUsers([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSearch = (text) => {
    setSearch(text);
    if (text.trim() === '') {
      setFilteredUsers(users);
    } else {
      const lower = text.toLowerCase();
      setFilteredUsers(
        users.filter(
          item =>
            item.name.toLowerCase().includes(lower) ||
            item.email.toLowerCase().includes(lower)
        )
      );
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUsers();
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <SearchBar value={search} onChangeText={handleSearch} />
      {filteredUsers.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 20 }}>No users found</Text>
      ) : (
        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <UserCard item={item} />}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </View>
  );
}
16. Run Command
bash
npx expo start
17. Flow
App starts and checks token.

If token exists, user list opens.

If token does not exist, login screen opens.

Login stores token.

User list loads API data.

Search filters users.

Pull-to-refresh reloads data.









Todo App Document
1. Project Setup
bash
npx create-expo-app TodoApp
cd TodoApp
npm install @react-native-async-storage/async-storage
AsyncStorage stores todo data locally and persists it between app launches.

2. Folder Structure
bash
TodoApp/
  App.js
  src/
    screens/
      TodoScreen.js
    components/
      TodoInput.js
      TodoItem.js
3. Source Files
App.js

src/screens/TodoScreen.js

src/components/TodoInput.js

src/components/TodoItem.js

4. App.js
js
import React from 'react';
import { SafeAreaView } from 'react-native';
import TodoScreen from './src/screens/TodoScreen';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TodoScreen />
    </SafeAreaView>
  );
}
5. src/components/TodoInput.js
js
import React from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function TodoInput({ value, onChangeText, onAdd }) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter todo"
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
      />
      <Button title="Add" onPress={onAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', padding: 12, gap: 10 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 45,
  },
});
6. src/components/TodoItem.js
js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function TodoItem({ item, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <Text style={styles.text}>{item.text}</Text>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onEdit(item.id)}>
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(item.id)}>
          <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    marginHorizontal: 12,
    marginBottom: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  text: { fontSize: 16, marginBottom: 8 },
  actions: { flexDirection: 'row', gap: 20 },
  edit: { color: 'blue' },
  delete: { color: 'red' },
});
7. src/screens/TodoScreen.js
js
import React, { useEffect, useState } from 'react';
import { View, FlatList, Alert, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TodoInput from '../components/TodoInput';
import TodoItem from '../components/TodoItem';

export default function TodoScreen() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const saved = await AsyncStorage.getItem('todos');
      const parsed = saved ? JSON.parse(saved) : [];
      setTodos(parsed);
    } catch (e) {
      setTodos([]);
    }
  };

  const saveTodos = async (list) => {
    await AsyncStorage.setItem('todos', JSON.stringify(list));
  };

  const addTodo = async () => {
    if (text.trim() === '') return;

    if (editId !== null) {
      const updated = todos.map(item =>
        item.id === editId ? { ...item, text } : item
      );
      setTodos(updated);
      await saveTodos(updated);
      setText('');
      setEditId(null);
      return;
    }

    const newTodo = {
      id: Date.now().toString(),
      text,
    };

    const updated = [newTodo, ...todos];
    setTodos(updated);
    await saveTodos(updated);
    setText('');
  };

  const deleteTodo = async (id) => {
    const updated = todos.filter(item => item.id !== id);
    setTodos(updated);
    await saveTodos(updated);
  };

  const editTodo = (id) => {
    const item = todos.find(t => t.id === id);
    if (item) {
      setText(item.text);
      setEditId(id);
    }
  };

  const clearAll = () => {
    Alert.alert('Clear All', 'Do you want to delete all todos?', [
      { text: 'Cancel' },
      {
        text: 'Yes',
        onPress: async () => {
          setTodos([]);
          await AsyncStorage.removeItem('todos');
        },
      },
    ]);
  };

  return (
    <View style={{ flex: 1, paddingTop: 20 }}>
      <TodoInput value={text} onChangeText={setText} onAdd={addTodo} />
      <Text
        onPress={clearAll}
        style={{ color: 'red', textAlign: 'right', paddingHorizontal: 12, marginBottom: 10 }}
      >
        Clear All
      </Text>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TodoItem item={item} onEdit={editTodo} onDelete={deleteTodo} />
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 30 }}>No todos added</Text>
        }
      />
    </View>
  );
}
8. CRUD Flow
Create: add a new todo from the input box.

Read: load todos from AsyncStorage on app start.

Update: edit a todo by selecting it and saving the new text.

Delete: remove a todo from the list.

Clear All: delete all stored todos.

9. Run Command
bash
npx expo start
10. Interview Line
You can say:

“I built a Todo app with full CRUD using AsyncStorage for persistence. I used TextInput for adding and editing tasks, FlatList to render the list efficiently, and stored the todo array as JSON in AsyncStorage.”





444444444444444444444444

Employee CRUD Document
1. Project Setup
bash
npx create-expo-app EmployeeApp
cd EmployeeApp
npm install @react-native-async-storage/async-storage
AsyncStorage stores data locally and supports saving object data as JSON strings.

2. Folder Structure
bash
EmployeeApp/
  App.js
  src/
    screens/
      EmployeeScreen.js
    components/
      EmployeeForm.js
      EmployeeItem.js
3. Source Files
App.js

src/screens/EmployeeScreen.js

src/components/EmployeeForm.js

src/components/EmployeeItem.js

4. App.js
js
import React from 'react';
import { SafeAreaView } from 'react-native';
import EmployeeScreen from './src/screens/EmployeeScreen';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <EmployeeScreen />
    </SafeAreaView>
  );
}
5. src/components/EmployeeForm.js
js
import React from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function EmployeeForm({
  name,
  setName,
  role,
  setRole,
  onSave,
  isEditing,
}) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Employee Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Employee Role"
        value={role}
        onChangeText={setRole}
        style={styles.input}
      />
      <Button title={isEditing ? 'Update' : 'Add'} onPress={onSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, gap: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 45,
  },
});
6. src/components/EmployeeItem.js
js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function EmployeeItem({ item, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.name}>{item.name}</Text>
        <Text>{item.role}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onEdit(item.id)}>
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(item.id)}>
          <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    marginHorizontal: 12,
    marginBottom: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: { fontSize: 16, fontWeight: 'bold' },
  actions: { flexDirection: 'row', gap: 16 },
  edit: { color: 'blue' },
  delete: { color: 'red' },
});
7. src/screens/EmployeeScreen.js
js
import React, { useEffect, useState } from 'react';
import { View, FlatList, Alert, Text, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import EmployeeForm from '../components/EmployeeForm';
import EmployeeItem from '../components/EmployeeItem';

export default function EmployeeScreen() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const saved = await AsyncStorage.getItem('employees');
      const parsed = saved ? JSON.parse(saved) : [];
      setEmployees(parsed);
    } catch (e) {
      setEmployees([]);
    }
  };

  const saveEmployees = async (list) => {
    await AsyncStorage.setItem('employees', JSON.stringify(list));
  };

  const onSave = async () => {
    if (name.trim() === '' || role.trim() === '') return;

    if (editId !== null) {
      const updated = employees.map(item =>
        item.id === editId ? { ...item, name, role } : item
      );
      setEmployees(updated);
      await saveEmployees(updated);
      setName('');
      setRole('');
      setEditId(null);
      return;
    }

    const newEmployee = {
      id: Date.now().toString(),
      name,
      role,
    };

    const updated = [newEmployee, ...employees];
    setEmployees(updated);
    await saveEmployees(updated);
    setName('');
    setRole('');
  };

  const onEdit = (id) => {
    const emp = employees.find(item => item.id === id);
    if (emp) {
      setName(emp.name);
      setRole(emp.role);
      setEditId(id);
    }
  };

  const onDelete = (id) => {
    Alert.alert('Delete Employee', 'Are you sure?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const updated = employees.filter(item => item.id !== id);
          setEmployees(updated);
          await saveEmployees(updated);
        },
      },
    ]);
  };

  const clearAll = () => {
    Alert.alert('Clear All', 'Delete all employees?', [
      { text: 'Cancel' },
      {
        text: 'Yes',
        onPress: async () => {
          setEmployees([]);
          await AsyncStorage.removeItem('employees');
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Employee CRUD</Text>
      <EmployeeForm
        name={name}
        setName={setName}
        role={role}
        setRole={setRole}
        onSave={onSave}
        isEditing={editId !== null}
      />
      <Text onPress={clearAll} style={styles.clear}>
        Clear All
      </Text>

      <FlatList
        data={employees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EmployeeItem item={item} onEdit={onEdit} onDelete={onDelete} />
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 30 }}>
            No employees added
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 20 },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
  clear: {
    color: 'red',
    textAlign: 'right',
    paddingHorizontal: 12,
    marginBottom: 10,
    marginTop: 8,
  },
});
8. CRUD Flow
Create: add new employee using form.

Read: load employees from AsyncStorage on app start.

Update: select employee and edit name/role.

Delete: remove one employee.

Clear All: remove all stored employee data.

9. Run Command
bash
npx expo start
10. Interview Line
You can say:

“I built an Employee CRUD app using AsyncStorage for local persistence. I used TextInput for form fields, FlatList for displaying employees, and stored the list as JSON so that the data remains after app restart.”










5



5555555555555555555555555555555

Maps Project Document
1. Project Setup
bash
npx create-expo-app MapsApp
cd MapsApp
npm install react-native-maps
npx expo install expo-location
npm install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
Expo Location provides GPS access and permission handling, while React Native Maps is used to show the map and marker.

2. Folder Structure
bash
MapsApp/
  App.js
  src/
    navigation/
      RootNavigator.js
      HomeStack.js
      MapStack.js
      GeoFenceStack.js
      PermissionStack.js
    screens/
      HomeScreen.js
      MapScreen.js
      CurrentLocationScreen.js
      GeoFenceScreen.js
      PermissionScreen.js
    components/
      MapHeader.js
      LocationButton.js
3. Source Files
App.js

src/navigation/RootNavigator.js

src/navigation/HomeStack.js

src/navigation/MapStack.js

src/navigation/GeoFenceStack.js

src/navigation/PermissionStack.js

src/screens/HomeScreen.js

src/screens/MapScreen.js

src/screens/CurrentLocationScreen.js

src/screens/GeoFenceScreen.js

src/screens/PermissionScreen.js

src/components/MapHeader.js

src/components/LocationButton.js

4. App.js
js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
}
5. src/navigation/RootNavigator.js
js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import MapScreen from '../screens/MapScreen';
import CurrentLocationScreen from '../screens/CurrentLocationScreen';
import GeoFenceScreen from '../screens/GeoFenceScreen';
import PermissionScreen from '../screens/PermissionScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Map" component={MapScreen} />
      <Stack.Screen name="CurrentLocation" component={CurrentLocationScreen} />
      <Stack.Screen name="GeoFence" component={GeoFenceScreen} />
      <Stack.Screen name="Permission" component={PermissionScreen} />
    </Stack.Navigator>
  );
}
6. src/screens/PermissionScreen.js
js
import React, { useState } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import * as Location from 'expo-location';

export default function PermissionScreen({ navigation }) {
  const [status, setStatus] = useState(null);

  const requestPermission = async () => {
    const { status: fgStatus } = await Location.requestForegroundPermissionsAsync();
    setStatus(fgStatus);
    if (fgStatus !== 'granted') {
      Alert.alert('Permission denied', 'Location permission is required');
      return;
    }
    navigation.navigate('CurrentLocation');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text>Location Permission: {status || 'Not requested'}</Text>
      <Button title="Request Permission" onPress={requestPermission} />
    </View>
  );
}
7. src/screens/CurrentLocationScreen.js
js
import React, { useEffect, useState } from 'react';
import { View, Text, Button } from 'react-native';
import * as Location from 'expo-location';

export default function CurrentLocationScreen({ navigation }) {
  const [location, setLocation] = useState(null);

  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return;

    const current = await Location.getCurrentPositionAsync({});
    setLocation(current);
  };

  useEffect(() => {
    getLocation();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text>Current Location</Text>
      {location && (
        <Text>
          Lat: {location.coords.latitude}, Lng: {location.coords.longitude}
        </Text>
      )}
      <Button title="Go to Map" onPress={() => navigation.navigate('Map')} />
    </View>
  );
}
8. src/screens/MapScreen.js
js
import React, { useEffect, useState } from 'react';
import { View, Button } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';

export default function MapScreen() {
  const [region, setRegion] = useState(null);
  const [marker, setMarker] = useState(null);

  useEffect(() => {
    const load = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      const current = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = current.coords;

      const regionData = {
        latitude,
        longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };

      setRegion(regionData);
      setMarker({ latitude, longitude });
    };

    load();
  }, []);

  if (!region) return <View style={{ flex: 1 }} />;

  return (
    <View style={{ flex: 1 }}>
      <MapView style={{ flex: 1 }} region={region}>
        {marker && <Marker coordinate={marker} title="My Location" />}
      </MapView>
    </View>
  );
}
9. src/screens/GeoFenceScreen.js
js
import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';

const GEOFENCE_TASK = 'geofence-task';

TaskManager.defineTask(GEOFENCE_TASK, ({ data, error }) => {
  if (error) return;
  if (data) {
    const { eventType, region } = data;
    console.log('Geofence event:', eventType, region);
  }
});

export default function GeoFenceScreen() {
  const [message, setMessage] = useState('Geofence screen');

  useEffect(() => {
    const startGeofence = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setMessage('Permission denied');
        return;
      }

      await Location.startGeofencingAsync(GEOFENCE_TASK, [
        {
          identifier: 'office',
          latitude: 17.385,
          longitude: 78.4867,
          radius: 500,
          notifyOnEnter: true,
          notifyOnExit: true,
        },
      ]);

      setMessage('Geofencing started');
    };

    startGeofence();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text>{message}</Text>
    </View>
  );
}
10. src/screens/HomeScreen.js
js
import React from 'react';
import { View, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20, gap: 12 }}>
      <Button title="Permission Screen" onPress={() => navigation.navigate('Permission')} />
      <Button title="Current Location" onPress={() => navigation.navigate('CurrentLocation')} />
      <Button title="Map Screen" onPress={() => navigation.navigate('Map')} />
      <Button title="Geofence Screen" onPress={() => navigation.navigate('GeoFence')} />
    </View>
  );
}
11. Run Command
bash
npx expo start
12. Flow
App opens on Home screen.

User goes to Permission screen and grants location access.

App gets current GPS location.

Map screen shows marker on current position.

Geofence screen starts background geofencing around a chosen area.

13. Interview Line
You can say:

“I built a maps app with four screens using React Navigation. It requests location permission, fetches current GPS coordinates, shows a marker on the map, and starts geofencing for a defined region.


66666666666666666666666

Google Maps Current Location
1. Project Setup
bash
npx create-expo-app GoogleMapApp
cd GoogleMapApp
npm install react-native-maps
npx expo install expo-location
npm install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
Expo Location is used to get the device’s current geolocation, and react-native-maps provides the map view and marker support.

2. Folder Structure
bash
GoogleMapApp/
  App.js
  src/
    navigation/
      RootNavigator.js
      HomeScreen.js
      MapScreen.js
      PermissionScreen.js
    components/
      MapHeader.js
      LocationButton.js
3. Source Files
App.js

src/navigation/RootNavigator.js

src/screens/HomeScreen.js

src/screens/MapScreen.js

src/screens/PermissionScreen.js

src/components/MapHeader.js

src/components/LocationButton.js

4. App.js
js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
}
5. src/navigation/RootNavigator.js
js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import PermissionScreen from '../screens/PermissionScreen';
import MapScreen from '../screens/MapScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Permission" component={PermissionScreen} />
      <Stack.Screen name="Map" component={MapScreen} />
    </Stack.Navigator>
  );
}
6. src/screens/HomeScreen.js
js
import React from 'react';
import { View, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20, gap: 12 }}>
      <Button title="Enable Location Permission" onPress={() => navigation.navigate('Permission')} />
      <Button title="Open Map" onPress={() => navigation.navigate('Map')} />
    </View>
  );
}
7. src/screens/PermissionScreen.js
js
import React, { useState } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import * as Location from 'expo-location';

export default function PermissionScreen({ navigation }) {
  const [status, setStatus] = useState('Not requested');

  const requestPermission = async () => {
    const { status: fgStatus } = await Location.requestForegroundPermissionsAsync();
    setStatus(fgStatus);
    if (fgStatus !== 'granted') {
      Alert.alert('Permission denied', 'Location permission is required');
      return;
    }
    navigation.navigate('Map');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20, gap: 12 }}>
      <Text>Permission: {status}</Text>
      <Button title="Request Location Permission" onPress={requestPermission} />
    </View>
  );
}
8. src/screens/MapScreen.js
js
import React, { useEffect, useState } from 'react';
import { View, Button, Text } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';

export default function MapScreen() {
  const [region, setRegion] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(null);

  useEffect(() => {
    const loadLocation = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      const loc = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = loc.coords;

      setCurrentLocation({ latitude, longitude });
      setRegion({
        latitude,
        longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    };

    loadLocation();
  }, []);

  const centerToLocation = async () => {
    const loc = await Location.getCurrentPositionAsync({});
    const { latitude, longitude } = loc.coords;

    setCurrentLocation({ latitude, longitude });
    setRegion({
      latitude,
      longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    });
  };

  if (!region) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading map...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <MapView style={{ flex: 1 }} region={region}>
        {currentLocation && (
          <Marker coordinate={currentLocation} title="My Current Location" />
        )}
      </MapView>

      <View style={{ position: 'absolute', bottom: 30, right: 20 }}>
        <Button title="My Location" onPress={centerToLocation} />
      </View>
    </View>
  );
}
9. Commands to Run
bash
npx expo start
10. Flow
App opens on Home screen.

User requests location permission.

App gets current GPS coordinates.

Map opens and shows a marker at the current location.

“My Location” button recenters the map to the latest GPS position.

11. Interview Line
You can say:

“I built a Google Maps style screen using Expo Location to get the current GPS position and react-native-maps to render the map and marker. I also handled permission requesting before showing the location.”









77777777777777777777777777777
1. Project Setup
bash
npx create-expo-app FirebaseApp
cd FirebaseApp
npx expo install firebase
npm install @react-native-firebase/app @react-native-firebase/crashlytics
npm install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
Expo supports Firebase integration, and React Native Firebase Crashlytics provides crash reporting for React Native apps.

2. Folder Structure
bash
FirebaseApp/
  App.js
  firebaseConfig.js
  firebase.json
  app.json
  src/
    navigation/
      RootNavigator.js
      AuthStack.js
      AppStack.js
    screens/
      LoginScreen.js
      HomeScreen.js
    services/
      authService.js
      crashService.js
3. Source Files
App.js

firebaseConfig.js

firebase.json

app.json

src/navigation/RootNavigator.js

src/navigation/AuthStack.js

src/navigation/AppStack.js

src/screens/LoginScreen.js

src/screens/HomeScreen.js

src/services/authService.js

src/services/crashService.js

4. firebaseConfig.js
js
import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_AUTH_DOMAIN',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_STORAGE_BUCKET',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

export const app = initializeApp(firebaseConfig);
5. src/services/authService.js
js
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { app } from '../../firebaseConfig';

const auth = getAuth(app);

export const loginUser = async (email, password) => {
  return await signInWithEmailAndPassword(auth, email, password);
};

export const logoutUser = async () => {
  return await signOut(auth);
};
6. src/services/crashService.js
js
import crashlytics from '@react-native-firebase/crashlytics';

export const logMessage = async (message) => {
  await crashlytics().log(message);
};

export const setUser = async (uid) => {
  await crashlytics().setUserId(uid);
};

export const recordError = async (error) => {
  await crashlytics().recordError(error);
};
Crashlytics collects logs, crash reports, and stack traces, and can be configured through firebase.json.

7. src/navigation/RootNavigator.js
js
import React, { useState, useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged, getAuth } from 'firebase/auth';
import { app } from '../../firebaseConfig';
import AuthStack from './AuthStack';
import AppStack from './AppStack';

const Stack = createNativeStackNavigator();
const auth = getAuth(app);

export default function RootNavigator() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) return null;

  return user ? <AppStack /> : <AuthStack />;
}
8. src/navigation/AuthStack.js
js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
}
9. src/navigation/AppStack.js
js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
    </Stack.Navigator>
  );
}
10. src/screens/LoginScreen.js
js
import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import { loginUser } from '../services/authService';
import { logMessage, setUser, recordError } from '../services/crashService';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const onLogin = async () => {
    try {
      await logMessage('Login attempt started');
      const result = await loginUser(email, password);
      await setUser(result.user.uid);
    } catch (error) {
      setErrorMsg('Login failed');
      await recordError(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Firebase Login</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />
      {errorMsg ? <Text style={styles.error}>{errorMsg}</Text> : null}
      <Button title="Login" onPress={onLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  error: { color: 'red', marginBottom: 10 },
});
11. src/screens/HomeScreen.js
js
import React from 'react';
import { View, Text, Button } from 'react-native';
import { logoutUser } from '../services/authService';

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home Screen</Text>
      <Button title="Logout" onPress={logoutUser} />
    </View>
  );
}
12. firebase.json
json
{
  "react-native": {
    "crashlytics_debug_enabled": true,
    "crashlytics_auto_collection_enabled": true,
    "analytics_auto_collection_enabled": true
  }
}
Crashlytics can be enabled or disabled through React Native Firebase configuration and supports debug settings.

13. app.json
json
{
  "expo": {
    "plugins": [
      "@react-native-firebase/app",
      "@react-native-firebase/crashlytics"
    ]
  }
}
14. Run Command
bash
npx expo start
15. Flow
App starts and checks Firebase auth state.

If user is logged in, Home screen opens.

If not, Login screen opens.

On login, Firebase Auth signs in the user.

Crashlytics logs events and records errors.

16. Interview Line
You can say:

“I integrated Firebase Authentication for login and Crashlytics for crash reporting. Firebase Auth handles sign-in state, and Crashlytics logs app events and records errors for debugging and stability monitoring.”










8888888888888888888888888

Here is a Redux Toolkit example in React Native/Expo style. Redux Toolkit’s recommended setup uses configureStore and createSlice to reduce boilerplate.

1) Project setup
bash
npx create-expo-app ReduxExample
cd ReduxExample
npm install @reduxjs/toolkit react-redux
2) Folder structure
bash
ReduxExample/
  App.js
  src/
    store/
      store.js
    features/
      counter/
        counterSlice.js
    screens/
      CounterScreen.js
3) Source files to create
App.js

src/store/store.js

src/features/counter/counterSlice.js

src/screens/CounterScreen.js

4) src/features/counter/counterSlice.js
js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  value: 0,
};

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
  },
});

export const { increment, decrement, incrementByAmount } = counterSlice.actions;
export default counterSlice.reducer;
createSlice lets you define state, reducers, and generated actions in one place.

5) src/store/store.js
js
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
configureStore is the standard way to create the Redux store in Redux Toolkit.

6) src/screens/CounterScreen.js
js
import React from 'react';
import { View, Text, Button, TextInput } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  increment,
  decrement,
  incrementByAmount,
} from '../features/counter/counterSlice';

export default function CounterScreen() {
  const dispatch = useDispatch();
  const value = useSelector((state) => state.counter.value);
  const [amount, setAmount] = React.useState('');

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20, gap: 12 }}>
      <Text style={{ fontSize: 28, textAlign: 'center' }}>{value}</Text>

      <Button title="Increment" onPress={() => dispatch(increment())} />
      <Button title="Decrement" onPress={() => dispatch(decrement())} />

      <TextInput
        placeholder="Enter amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 10,
          borderRadius: 8,
        }}
      />

      <Button
        title="Add Amount"
        onPress={() => dispatch(incrementByAmount(Number(amount) || 0))}
      />
    </View>
  );
}
7) App.js
js
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import CounterScreen from './src/screens/CounterScreen';

export default function App() {
  return (
    <Provider store={store}>
      <CounterScreen />
    </Provider>
  );
}
8) Run command
bash
npx expo start
9) Interview line
You can say:

“I used Redux Toolkit with configureStore and createSlice to manage counter state. The UI dispatches actions like increment, decrement, and increment by amount, and the value is read using useSelector.”

If you want, I can give you the Redux Toolkit example for Todo CRUD too.





















Here is a Redux Toolkit Todo CRUD example in React Native/Expo style. Redux Toolkit’s createSlice is the standard way to define CRUD reducers and actions, and useSelector/useDispatch are used to read and update state from the store.

1) Project setup
bash
npx create-expo-app ReduxTodoApp
cd ReduxTodoApp
npm install @reduxjs/toolkit react-redux
2) Folder structure
bash
ReduxTodoApp/
  App.js
  src/
    store/
      store.js
    features/
      todo/
        todoSlice.js
    screens/
      TodoScreen.js
3) Source files to create
App.js

src/store/store.js

src/features/todo/todoSlice.js

src/screens/TodoScreen.js

4) src/features/todo/todoSlice.js
js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.items.push({
        id: Date.now().toString(),
        text: action.payload,
      });
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    updateTodo: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.items.find(item => item.id === id);
      if (todo) {
        todo.text = text;
      }
    },
    clearTodos: (state) => {
      state.items = [];
    },
  },
});

export const { addTodo, deleteTodo, updateTodo, clearTodos } = todoSlice.actions;
export default todoSlice.reducer;
5) src/store/store.js
js
import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../features/todo/todoSlice';

export const store = configureStore({
  reducer: {
    todo: todoReducer,
  },
});
configureStore is the standard Redux Toolkit store setup, and createSlice reduces reducer boilerplate.

6) src/screens/TodoScreen.js
js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, deleteTodo, updateTodo, clearTodos } from '../features/todo/todoSlice';

export default function TodoScreen() {
  const dispatch = useDispatch();
  const todos = useSelector(state => state.todo.items);

  const [text, setText] = useState('');
  const [editId, setEditId] = useState(null);

  const handleSave = () => {
    if (text.trim() === '') return;

    if (editId) {
      dispatch(updateTodo({ id: editId, text }));
      setEditId(null);
    } else {
      dispatch(addTodo(text));
    }

    setText('');
  };

  const handleEdit = (item) => {
    setText(item.text);
    setEditId(item.id);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Redux Toolkit Todo CRUD</Text>

      <TextInput
        placeholder="Enter todo"
        value={text}
        onChangeText={setText}
        style={styles.input}
      />

      <View style={styles.buttons}>
        <Button title={editId ? 'Update' : 'Add'} onPress={handleSave} />
        <Button title="Clear All" onPress={() => dispatch(clearTodos())} />
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.todoText}>{item.text}</Text>
            <View style={styles.row}>
              <TouchableOpacity onPress={() => handleEdit(item)}>
                <Text style={styles.edit}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => dispatch(deleteTodo(item.id))}>
                <Text style={styles.delete}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 20 }}>No todos yet</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  buttons: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  card: {
    padding: 14,
    marginBottom: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  todoText: { fontSize: 16, marginBottom: 8 },
  row: { flexDirection: 'row', gap: 16 },
  edit: { color: 'blue' },
  delete: { color: 'red' },
});
7) App.js
js
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import TodoScreen from './src/screens/TodoScreen';

export default function App() {
  return (
    <Provider store={store}>
      <TodoScreen />
    </Provider>
  );
}
8) Run command
bash
npx expo start
9) CRUD flow
Create: type text and tap Add.

Read: list is rendered from Redux store.

Update: tap Edit, change text, then tap Update.

Delete: tap Delete.

Clear All: removes all todos from store.

10) Interview line
You can say:

“I used Redux Toolkit for Todo CRUD. createSlice defines add, update, delete, and clear actions, configureStore creates the store, and useSelector and useDispatch connect the UI to Redux state.”

If you want, I can give you the same Todo CRUD with AsyncStorage persistence next.





222222222222222222222222

Yes — here is a full clean project document for a Maps + GPS Tracking + Geofencing + Permission Handling app using Expo. Expo Location supports current location, location updates, and geofencing, while react-native-maps provides the map and marker UI.

1. Project Setup
bash
npx create-expo-app LocationTrackerApp
cd LocationTrackerApp
npm install react-native-maps
npx expo install expo-location expo-task-manager
npm install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
expo-location is used for GPS and permission handling, and geofencing requires expo-task-manager with the geofence task defined in the top-level scope.

2. Folder Structure
bash
LocationTrackerApp/
  App.js
  src/
    navigation/
      RootNavigator.js
    screens/
      HomeScreen.js
      PermissionScreen.js
      CurrentLocationScreen.js
      LiveTrackingScreen.js
      GeoFenceScreen.js
    components/
      MapHeader.js
      LocationInfo.js
3. Source Files
App.js

src/navigation/RootNavigator.js

src/screens/HomeScreen.js

src/screens/PermissionScreen.js

src/screens/CurrentLocationScreen.js

src/screens/LiveTrackingScreen.js

src/screens/GeoFenceScreen.js

src/components/MapHeader.js

src/components/LocationInfo.js

4. App.js
js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
}
5. src/navigation/RootNavigator.js
js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import PermissionScreen from '../screens/PermissionScreen';
import CurrentLocationScreen from '../screens/CurrentLocationScreen';
import LiveTrackingScreen from '../screens/LiveTrackingScreen';
import GeoFenceScreen from '../screens/GeoFenceScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Permission" component={PermissionScreen} />
      <Stack.Screen name="CurrentLocation" component={CurrentLocationScreen} />
      <Stack.Screen name="LiveTracking" component={LiveTrackingScreen} />
      <Stack.Screen name="GeoFence" component={GeoFenceScreen} />
    </Stack.Navigator>
  );
}
6. src/screens/HomeScreen.js
js
import React from 'react';
import { View, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20, gap: 12 }}>
      <Button
        title="Permission Screen"
        onPress={() => navigation.navigate('Permission')}
      />
      <Button
        title="Current Location"
        onPress={() => navigation.navigate('CurrentLocation')}
      />
      <Button
        title="Live Tracking"
        onPress={() => navigation.navigate('LiveTracking')}
      />
      <Button
        title="Geofencing"
        onPress={() => navigation.navigate('GeoFence')}
      />
    </View>
  );
}
7. src/screens/PermissionScreen.js
js
import React, { useState } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import * as Location from 'expo-location';

export default function PermissionScreen({ navigation }) {
  const [status, setStatus] = useState('Not requested');

  const requestPermission = async () => {
    const { status: fgStatus } = await Location.requestForegroundPermissionsAsync();
    setStatus(fgStatus);

    if (fgStatus !== 'granted') {
      Alert.alert('Permission denied', 'Location permission is required');
      return;
    }

    navigation.navigate('CurrentLocation');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20, gap: 12 }}>
      <Text>Permission Status: {status}</Text>
      <Button title="Request Location Permission" onPress={requestPermission} />
    </View>
  );
}
8. src/screens/CurrentLocationScreen.js
js
import React, { useEffect, useState } from 'react';
import { View, Text, Button } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';

export default function CurrentLocationScreen({ navigation }) {
  const [region, setRegion] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(null);

  useEffect(() => {
    loadLocation();
  }, []);

  const loadLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return;

    const loc = await Location.getCurrentPositionAsync({});
    const { latitude, longitude } = loc.coords;

    const data = {
      latitude,
      longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    };

    setCurrentLocation({ latitude, longitude });
    setRegion(data);
  };

  if (!region) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading current location...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <MapView style={{ flex: 1 }} region={region}>
        {currentLocation && (
          <Marker coordinate={currentLocation} title="Current Location" />
        )}
      </MapView>

      <View style={{ padding: 16 }}>
        <Button title="Go to Live Tracking" onPress={() => navigation.navigate('LiveTracking')} />
      </View>
    </View>
  );
}
Expo Location can poll for the current location, and getCurrentPositionAsync returns GPS coordinates from the device.

9. src/screens/LiveTrackingScreen.js
js
import React, { useEffect, useState } from 'react';
import { View, Text, Button } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import * as Location from 'expo-location';

export default function LiveTrackingScreen() {
  const [region, setRegion] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [path, setPath] = useState([]);

  useEffect(() => {
    let subscription;

    const startTracking = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      const current = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = current.coords;

      const initial = {
        latitude,
        longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };

      setRegion(initial);
      setCurrentLocation({ latitude, longitude });
      setPath([{ latitude, longitude }]);

      subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 3000,
          distanceInterval: 5,
        },
        (location) => {
          const { latitude, longitude } = location.coords;
          setCurrentLocation({ latitude, longitude });
          setRegion({
            latitude,
            longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          });
          setPath((prev) => [...prev, { latitude, longitude }]);
        }
      );
    };

    startTracking();

    return () => {
      if (subscription) subscription.remove();
    };
  }, []);

  if (!region) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Starting live tracking...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <MapView style={{ flex: 1 }} region={region}>
        {currentLocation && (
          <Marker coordinate={currentLocation} title="Live Location" />
        )}
        {path.length > 1 && (
          <Polyline coordinates={path} strokeWidth={4} strokeColor="blue" />
        )}
      </MapView>
    </View>
  );
}
Expo Location allows subscribing to location update events, which is the basis for live tracking.

10. src/screens/GeoFenceScreen.js
js
import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';

const GEOFENCE_TASK = 'geofence-task';

TaskManager.defineTask(GEOFENCE_TASK, ({ data, error }) => {
  if (error) return;
  if (data) {
    const { eventType, region } = data;
    console.log('Geofence event:', eventType, region);
  }
});

export default function GeoFenceScreen() {
  const [message, setMessage] = useState('Geofence not started');

  useEffect(() => {
    startGeofence();
  }, []);

  const startGeofence = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setMessage('Permission denied');
      return;
    }

    await Location.startGeofencingAsync(GEOFENCE_TASK, [
      {
        identifier: 'office',
        latitude: 17.385,
        longitude: 78.4867,
        radius: 500,
        notifyOnEnter: true,
        notifyOnExit: true,
      },
    ]);

    setMessage('Geofencing started');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text>{message}</Text>
    </View>
  );
}
Geofencing requires a top-level task definition with TaskManager.defineTask, and iOS allows a limited number of monitored regions.

11. src/components/MapHeader.js
js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MapHeader({ title }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, backgroundColor: '#1e90ff' },
  title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
12. src/components/LocationInfo.js
js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function LocationInfo({ latitude, longitude }) {
  return (
    <View style={styles.box}>
      <Text>Latitude: {latitude}</Text>
      <Text>Longitude: {longitude}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    padding: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    margin: 12,
  },
});
13. Run Command
bash
npx expo start
14. Feature Flow
User opens the app.

Home screen shows all location features.

Permission screen requests access.

Current Location screen shows GPS position on the map.

Live Tracking screen tracks movement and draws the path.

Geofence screen starts monitoring a region and logs enter/exit events.

15. Interview Line
You can say:

“I built a location service app using Expo Location and React Native Maps. It handles permissions, gets current GPS coordinates, tracks live movement, and starts geofencing with task manager support.”










































Offline App Document
1. Project Scope
This app includes offline database storage, login, registration, employee CRUD, crash analytics, and deployment readiness. Expo provides SQLite for local storage, React Native Firebase Crashlytics handles crash reporting, and EAS Submit is used for Play Store and App Store submission.

2. Project Setup
bash
npx create-expo-app OfflineEmployeeApp
cd OfflineEmployeeApp
npm install firebase
npm install @react-native-firebase/app @react-native-firebase/crashlytics
npx expo install expo-sqlite
npm install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
SQLite is the local offline database, Crashlytics is for error tracking, and Firebase is used for authentication and cloud sync.

3. Folder Structure
bash
OfflineEmployeeApp/
  App.js
  firebaseConfig.js
  firebase.json
  eas.json
  src/
    navigation/
      RootNavigator.js
      AuthStack.js
      AppStack.js
    db/
      database.js
    services/
      authService.js
      employeeService.js
      crashService.js
    screens/
      LoginScreen.js
      RegisterScreen.js
      EmployeeScreen.js
    components/
      EmployeeForm.js
      EmployeeItem.js
4. Firebase Config
js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_AUTH_DOMAIN',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_STORAGE_BUCKET',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
5. firebase.json
json
{
  "react-native": {
    "crashlytics_debug_enabled": true,
    "crashlytics_auto_collection_enabled": true,
    "analytics_auto_collection_enabled": true
  }
}
Crashlytics can automatically collect crash reports, logs, and stack traces.

6. eas.json
json
{
  "cli": {
    "version": ">= 8.0.0"
  },
  "build": {
    "production": {
      "android": {
        "buildType": "apk"
      },
      "ios": {
        "simulator": false
      }
    }
  },
  "submit": {
    "production": {}
  }
}
EAS Submit is Expo’s hosted submission service for Android and iOS binaries.

7. App.js
js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
}
8. src/navigation/RootNavigator.js
js
import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { observeAuth } from '../services/authService';
import AuthStack from './AuthStack';
import AppStack from './AppStack';

export default function RootNavigator() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = observeAuth((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return user ? <AppStack /> : <AuthStack />;
}
9. src/navigation/AuthStack.js
js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}
10. src/navigation/AppStack.js
js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import EmployeeScreen from '../screens/EmployeeScreen';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Employees" component={EmployeeScreen} />
    </Stack.Navigator>
  );
}
11. src/services/authService.js
js
import { auth } from '../../firebaseConfig';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';

export const registerUser = async (email, password) => {
  return await createUserWithEmailAndPassword(auth, email, password);
};

export const loginUser = async (email, password) => {
  return await signInWithEmailAndPassword(auth, email, password);
};

export const logoutUser = async () => {
  return await signOut(auth);
};

export const observeAuth = (callback) => {
  return onAuthStateChanged(auth, callback);
};
12. src/services/crashService.js
js
import crashlytics from '@react-native-firebase/crashlytics';

export const logMessage = async (message) => {
  await crashlytics().log(message);
};

export const setUser = async (uid) => {
  await crashlytics().setUserId(uid);
};

export const recordError = async (error) => {
  await crashlytics().recordError(error);
};
Crashlytics helps collect logs, crash reports, and stack traces, including caught JavaScript errors.

13. src/db/database.js
js
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('employees.db');

export const initDatabase = () => {
  db.transaction((tx) => {
    tx.executeSql(
      'CREATE TABLE IF NOT EXISTS employees (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, role TEXT);'
    );
  });
};

export const getDB = () => db;
SQLite provides a local database that can be queried with SQL and used for offline storage.

14. src/services/employeeService.js
js
import { getDB } from '../db/database';

const db = getDB();

export const addEmployeeLocal = (name, role) => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'INSERT INTO employees (name, role) VALUES (?, ?)',
        [name, role],
        (_, result) => resolve(result),
        (_, error) => reject(error)
      );
    });
  });
};

export const getEmployeesLocal = () => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'SELECT * FROM employees ORDER BY id DESC',
        [],
        (_, result) => resolve(result.rows._array),
        (_, error) => reject(error)
      );
    });
  });
};

export const updateEmployeeLocal = (id, name, role) => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'UPDATE employees SET name = ?, role = ? WHERE id = ?',
        [name, role, id],
        (_, result) => resolve(result),
        (_, error) => reject(error)
      );
    });
  });
};

export const deleteEmployeeLocal = (id) => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'DELETE FROM employees WHERE id = ?',
        [id],
        (_, result) => resolve(result),
        (_, error) => reject(error)
      );
    });
  });
};
15. src/screens/RegisterScreen.js
js
import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import { registerUser } from '../services/authService';

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const onRegister = async () => {
    try {
      setError('');
      await registerUser(email, password);
      navigation.navigate('Login');
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title="Register" onPress={onRegister} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 12 },
  error: { color: 'red', marginBottom: 10 },
});
16. src/screens/LoginScreen.js
js
import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import { loginUser } from '../services/authService';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const onLogin = async () => {
    try {
      setError('');
      await loginUser(email, password);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title="Login" onPress={onLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 12 },
  error: { color: 'red', marginBottom: 10 },
});
17. src/components/EmployeeForm.js
js
import React from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function EmployeeForm({ name, setName, role, setRole, onSave, isEditing }) {
  return (
    <View style={styles.container}>
      <TextInput placeholder="Employee Name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Employee Role" value={role} onChangeText={setRole} style={styles.input} />
      <Button title={isEditing ? 'Update' : 'Add'} onPress={onSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, gap: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 12, height: 45 },
});
18. src/components/EmployeeItem.js
js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function EmployeeItem({ item, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.name}>{item.name}</Text>
        <Text>{item.role}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onEdit(item.id)}>
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(item.id)}>
          <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    marginHorizontal: 12,
    marginBottom: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: { fontSize: 16, fontWeight: 'bold' },
  actions: { flexDirection: 'row', gap: 16 },
  edit: { color: 'blue' },
  delete: { color: 'red' },
});
19. src/screens/EmployeeScreen.js
js
import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, StyleSheet, Button, Alert } from 'react-native';
import { initDatabase } from '../db/database';
import { addEmployeeLocal, getEmployeesLocal, updateEmployeeLocal, deleteEmployeeLocal } from '../services/employeeService';
import EmployeeForm from '../components/EmployeeForm';
import EmployeeItem from '../components/EmployeeItem';
import { logoutUser } from '../services/authService';
import { logMessage, recordError } from '../services/crashService';

export default function EmployeeScreen() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    initDatabase();
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const data = await getEmployeesLocal();
      setEmployees(data);
    } catch (e) {
      await recordError(e);
    }
  };

  const onSave = async () => {
    try {
      await logMessage('Saving employee');
      if (!name.trim() || !role.trim()) return;

      if (editId) {
        await updateEmployeeLocal(editId, name, role);
        setEditId(null);
      } else {
        await addEmployeeLocal(name, role);
      }

      setName('');
      setRole('');
      await loadEmployees();
    } catch (e) {
      await recordError(e);
    }
  };

  const onEdit = (id) => {
    const emp = employees.find((item) => item.id === id);
    if (emp) {
      setName(emp.name);
      setRole(emp.role);
      setEditId(id);
    }
  };

  const onDelete = (id) => {
    Alert.alert('Delete Employee', 'Are you sure?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteEmployeeLocal(id);
            await loadEmployees();
          } catch (e) {
            await recordError(e);
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Employee CRUD</Text>
      <EmployeeForm
        name={name}
        setName={setName}
        role={role}
        setRole={setRole}
        onSave={onSave}
        isEditing={editId !== null}
      />
      <Button title="Logout" onPress={logoutUser} />
      <FlatList
        data={employees}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <EmployeeItem item={item} onEdit={onEdit} onDelete={onDelete} />
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 30 }}>No employees added</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 20 },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
});
20. src/services/crashService.js
js
import crashlytics from '@react-native-firebase/crashlytics';

export const logMessage = async (message) => {
  await crashlytics().log(message);
};

export const setUser = async (uid) => {
  await crashlytics().setUserId(uid);
};

export const recordError = async (error) => {
  await crashlytics().recordError(error);
};
21. Run Command
bash
npx expo start
22. Store Deployment Notes
Build Android and iOS binaries with EAS.

Use EAS Submit to upload to Play Store and App Store.

Test Crashlytics in a production-like build.

Verify offline SQLite data before release.

23. Interview Line
You can say:

“I built an offline-first employee management app using SQLite for local storage, Firebase Authentication for login, Crashlytics for error analytics, and EAS Submit for store deployment.”



