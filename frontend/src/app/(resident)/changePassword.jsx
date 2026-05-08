import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { TextInput, ActivityIndicator } from 'react-native-paper';
import { COLORS } from '../../constants/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { API_ENDPOINTS } from '../../constants/api';
import { useAuth } from '../../context/AuthContext';

export default function ChangePasswordScreen() {
  const router = useRouter();
  const { user } = useAuth();
  
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'New passwords do not match');
      return;
    }

    setLoading(true);
    try {
      // Typically requires auth token which should be handled by your axios interceptor if you use it,
      // but here we use fetch. Make sure to pass the auth token.
      // Or ideally use the authService / residentService.
      const response = await fetch(API_ENDPOINTS.AUTH_CHANGE_PASSWORD, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          // 'Authorization': `Bearer ${token}` // Add token if required
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      
      const data = await response.json();
      if (response.ok) {
        Alert.alert('Success', 'Password changed successfully');
        router.back();
      } else {
        Alert.alert('Error', data.message || 'Failed to change password');
      }
    } catch (e) {
      Alert.alert('Network Error', 'Please try again later');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialCommunityIcons name="chevron-left" size={32} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Change Password</Text>
        <View style={{ width: 32 }} />
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.formSection}>
            <Text style={styles.instruction}>
              Your new password must be different from previous used passwords.
            </Text>
            
            <TextInput 
              label="Current Password" 
              value={currentPassword} 
              onChangeText={setCurrentPassword} 
              mode="outlined" 
              style={styles.input} 
              secureTextEntry={!showPassword}
              theme={{ colors: { primary: COLORS.primary, outline: COLORS.border } }} 
              textColor={COLORS.text} 
              right={<TextInput.Icon icon={showPassword ? "eye-off" : "eye"} onPress={() => setShowPassword(!showPassword)} />}
            />

            <TextInput 
              label="New Password" 
              value={newPassword} 
              onChangeText={setNewPassword} 
              mode="outlined" 
              style={styles.input} 
              secureTextEntry={!showPassword}
              theme={{ colors: { primary: COLORS.primary, outline: COLORS.border } }} 
              textColor={COLORS.text} 
            />

            <TextInput 
              label="Confirm New Password" 
              value={confirmPassword} 
              onChangeText={setConfirmPassword} 
              mode="outlined" 
              style={styles.input} 
              secureTextEntry={!showPassword}
              theme={{ colors: { primary: COLORS.primary, outline: COLORS.border } }} 
              textColor={COLORS.text} 
            />

            <TouchableOpacity style={styles.saveBtn} onPress={handleChangePassword} disabled={loading}>
              {loading ? <ActivityIndicator color={COLORS.textDark} /> : <Text style={styles.saveBtnText}>UPDATE PASSWORD</Text>}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 20, backgroundColor: COLORS.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.text },
  backBtn: { padding: 4 },
  scrollContent: { paddingBottom: 120 },
  formSection: { paddingHorizontal: 20, paddingTop: 30 },
  instruction: { fontSize: 14, color: COLORS.textLight, marginBottom: 30, lineHeight: 20 },
  input: { marginBottom: 20, backgroundColor: COLORS.surface },
  saveBtn: { backgroundColor: COLORS.primary, height: 60, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  saveBtnText: { color: '#000', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
});
