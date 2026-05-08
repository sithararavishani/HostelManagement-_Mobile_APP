// src/app/(auth)/forgot.jsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../constants/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { API_ENDPOINTS } from '../../constants/api';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleForgot = async () => {
    // client-side validation
    if (!email || !email.includes('@')) {
      Alert.alert('Validation Error', 'Please enter a valid email address');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(API_ENDPOINTS.AUTH_FORGOT_PASSWORD, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (response.ok) {
        Alert.alert('Success', data.message || 'Reset link sent');
        // navigate to reset screen – token handling would be via email link in real app
        router.replace('/(auth)/reset');
      } else {
        Alert.alert('Error', data.message || 'Failed to send reset link');
      }
    } catch (e) {
      Alert.alert('Network Error', 'Please try again later');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.logoCircle}>
            <MaterialCommunityIcons name="email-outline" size={50} color={COLORS.primary} />
          </View>
          <Text style={styles.title}>Forgot Password</Text>
        </View>
        <View style={styles.form}>
          <Text style={styles.instruction}>Enter your registered email address to receive a reset link.</Text>
          <View style={styles.inputWrapper}>
            <MaterialCommunityIcons name="email-outline" size={20} color={COLORS.textLight} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              placeholderTextColor={COLORS.textLight}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
          <TouchableOpacity onPress={handleForgot} disabled={loading} style={styles.actionButton}>
            {loading ? <ActivityIndicator color={COLORS.textDark} /> : <Text style={styles.actionButtonText}>Send Reset Link</Text>}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { flexGrow: 1, paddingBottom: 40 },
  header: { alignItems: 'center', marginVertical: 30 },
  logoCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: COLORS.border },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.text },
  form: { paddingHorizontal: 30 },
  instruction: { fontSize: 14, color: COLORS.textLight, marginBottom: 20 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 12, paddingHorizontal: 12, marginBottom: 20, borderWidth: 1, borderColor: COLORS.border, height: 50 },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, color: COLORS.text, fontSize: 16 },
  actionButton: { backgroundColor: COLORS.primary, borderRadius: 12, height: 50, alignItems: 'center', justifyContent: 'center' },
  actionButtonText: { color: COLORS.textDark, fontSize: 16, fontWeight: 'bold' },
});
