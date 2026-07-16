import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, StyleSheet} from 'react-native';
import {useAuth} from '../context/AuthContext';
import {loginApi} from '../services/authService';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LoginScreen = () => {
  const {login} = useAuth();
  const [companyCode, setCompanyCode] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!companyCode.trim() || !username.trim() || !password.trim()) {
      setError('All fields are required'); return;
    }
    if (companyCode.trim().length !== 6) {
      setError('Company Code must be 6 characters'); return;
    }
    if (!emailRegex.test(username)) {
      setError('Enter a valid email'); return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await loginApi({companyCode, username, password});
      setLoading(false);
      if (res.success && res.token && res.user) {
        await login(res.token, res.user);
      } else {
        setError(res.message);
      }
    } catch {
      setLoading(false);
      setError('Something went wrong. Try again.');
    }
  };

  return (
    <View style={s.container}>
      <View style={s.logo}><Text style={s.logoText}>Rx</Text></View>
      <Text style={s.title}>Pharmacist Login</Text>
      <Text style={s.subtitle}>Sign in to continue</Text>

      <Text style={s.label}>Company Code</Text>
      <TextInput style={s.input} placeholder="e.g. CMP001" value={companyCode} onChangeText={setCompanyCode} autoCapitalize="none" />

      <Text style={s.label}>Username</Text>
      <TextInput style={s.input} placeholder="e.g. pharmacist@test.com" value={username} onChangeText={setUsername} keyboardType="email-address" autoCapitalize="none" />

      <Text style={s.label}>Password</Text>
      <TextInput style={s.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />

      {!!error && <Text style={s.error}>{error}</Text>}

      <TouchableOpacity style={s.button} onPress={handleLogin} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.buttonText}>LOG IN</Text>}
      </TouchableOpacity>

      <Text style={s.hint}>Demo: CMP001 / gov@gmail.com / 123456</Text>
    </View>
  );
};

export default LoginScreen;

const s = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F5F5F5', padding: 24, justifyContent: 'center'},
  logo: {width: 80, height: 80, borderRadius: 40, borderWidth: 2, borderColor: '#1976D2', alignSelf: 'center', justifyContent: 'center', alignItems: 'center', marginBottom: 10},
  logoText: {fontSize: 26, fontWeight: '700', color: '#1976D2'},
  title: {fontSize: 24, fontWeight: '700', textAlign: 'center', color: '#1976D2'},
  subtitle: {textAlign: 'center', color: '#757575', marginBottom: 25},
  label: {fontWeight: '600', marginBottom: 6, marginTop: 12},
  input: {borderWidth: 1, borderColor: '#D9D9D9', borderRadius: 10, height: 48, paddingHorizontal: 14, backgroundColor: '#fff'},
  error: {color: '#E53935', marginTop: 12, textAlign: 'center'},
  button: {backgroundColor: '#1976D2', height: 50, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginTop: 20},
  buttonText: {color: '#fff', fontWeight: '700', fontSize: 16},
  hint: {textAlign: 'center', color: '#999', marginTop: 16, fontSize: 12},
});
