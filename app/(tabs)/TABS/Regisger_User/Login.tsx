import CustomText from "@/components/CustomText";
import { UseService } from "@/services/nestjs";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const LoginScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { id, name, price } = useLocalSearchParams();
  const { GetUser } = UseService();

  const HandelLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("خطأ", "يرجى إدخال البريد الإلكتروني وكلمة المرور");
      return;
    }

    setLoading(true);
    try {
      const userData = await GetUser({ email, password });
      console.log("--- Logged In User Data:", userData);
      Alert.alert("نجاح", "تم تسجيل الدخول بنجاح!");
      // Navigate to the home screen or dashboard after successful login
      router.navigate("/(tabs)");
    } catch (error: any) {
      console.error("--- Login Error:", error);
      Alert.alert("خطأ", error.message || "حدث خطأ أثناء تسجيل الدخول");
    } finally {
      setLoading(false);
    }
  };
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      {/* Decorative Background Blobs */}
      <View style={[styles.blob, styles.blob1]} />
      <View style={[styles.blob, styles.blob2]} />

      <View style={styles.glassCard}>
        {/* Header Section */}
        <View style={styles.header}>
          <CustomText weight="900" style={styles.welcomeText}>
            مرحباً بك مجدداً
          </CustomText>
          <CustomText weight="400" style={styles.subText}>
            سجل دخولك للمتابعة في تسوقك
          </CustomText>
        </View>

        {/* Form Section */}
        <View style={styles.form}>
          <CustomText weight="700" style={styles.label}>
            البريد الإلكتروني
          </CustomText>
          <TextInput
            style={styles.input}
            placeholder="example@mail.com"
            placeholderTextColor="#A0A0A0"
            textAlign="right"
            value={email}
            onChangeText={setEmail}
          />

          <CustomText weight="700" style={styles.label}>
            كلمة المرور
          </CustomText>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor="#A0A0A0"
            secureTextEntry
            textAlign="right"
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.forgotPass}>
            <CustomText weight="600" style={styles.forgotText}>
              نسيت كلمة المرور؟
            </CustomText>
          </TouchableOpacity>
        </View>

        {/* Buttons */}
        <TouchableOpacity
          onPress={HandelLogin}
          style={[styles.loginButton, loading && styles.loginButtonDisabled]}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <CustomText weight="800" style={styles.loginButtonText}>
              تسجيل الدخول
            </CustomText>
          )}
        </TouchableOpacity>

        <View style={styles.footer}>
          <TouchableOpacity
            onPress={() => {
              router.navigate("/(tabs)/TABS/Regisger_User/Register");
            }}
          >
            <CustomText weight="700" style={styles.linkText}>
              {" "}
              سجل الآن
            </CustomText>
          </TouchableOpacity>
          <CustomText weight="400" style={styles.noAccountText}>
            ليس لديك حساب؟
          </CustomText>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDF4E3", // Soft cream background
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 40,
    paddingBottom: 90, // Add some bottom margin to prevent content from being hidden behind the tab bar
  },
  blob: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    opacity: 0.6,
  },
  blob1: {
    top: -40,
    right: -50,
    backgroundColor: "#FFD3B6",
  },
  blob2: {
    bottom: 40,
    left: -60,
    backgroundColor: "#D1C4E9",
  },
  glassCard: {
    width: width * 0.88,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 35,
    padding: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.1,
    shadowRadius: 30,
    elevation: 10,
  },
  header: {
    alignItems: "flex-end", // RTL Header
    marginBottom: 30,
  },
  welcomeText: {
    fontSize: 28,
    color: "#1A1A1A",
  },
  subText: {
    fontSize: 15,
    color: "#7D7D7D",
    marginTop: 5,
  },
  form: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: "#4A4A4A",
    marginBottom: 8,
    marginRight: 5,
  },
  input: {
    backgroundColor: "#F2F2F7",
    height: 55,
    borderRadius: 15,
    paddingHorizontal: 20,
    fontSize: 16,
    marginBottom: 20,
    color: "#333",
    // Use your font name here if you linked it globally for TextInput
    fontFamily: "NotoSans-Arabic",
  },
  forgotPass: {
    alignSelf: "flex-start", // Left side for Arabic UI
  },
  forgotText: {
    color: "#FFA45B",
    fontSize: 13,
  },
  loginButton: {
    backgroundColor: "#2D3436",
    height: 55,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: "#FFF",
    fontSize: 18,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },
  noAccountText: {
    color: "#7D7D7D",
  },
  linkText: {
    color: "#2D3436",
  },
});
