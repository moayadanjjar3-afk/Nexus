import CustomText from "@/components/CustomText";
import { UseService } from "@/services/nestjs";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const RegisterScreen = () => {
  const { CreateUser } = UseService();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState("");
  const [phoneNumber, setPhone] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = "الرجاء إدخال الاسم الكامل";
    if (!email.trim()) {
      newErrors.email = "الرجاء إدخال البريد الإلكتروني";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "البريد الإلكتروني غير صحيح";
    }
    if (!address.trim()) newErrors.address = "الرجاء إدخال العنوان";
    if (!phoneNumber.trim()) newErrors.phoneNumber = "الرجاء إدخال رقم الهاتف";
    if (!password) {
      newErrors.password = "الرجاء إدخال كلمة المرور";
    } else if (password.length < 6) {
      newErrors.password = "كلمة المرور يجب أن تكون 6 أحرف على الأقل";
    }
    if (password !== confirmPassword) {
      newErrors.confirmPassword = "كلمات المرور غير متطابقة";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;
    setLoading(true);
    try {
      await CreateUser({ name, email, password, address, phoneNumber });
      Alert.alert("نجاح", "تم إنشاء الحساب بنجاح!");
      router.navigate("/(tabs)/TABS/Regisger_User/Login");
    } catch (error) {
      Alert.alert("خطأ", "حدث خطأ أثناء التسجيل.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent} // FIXED: Center content here
        keyboardShouldPersistTaps="handled"
      >
        {/* Decorative Background Blobs */}
        <View style={[styles.blob, styles.blob1]} />
        <View style={[styles.blob, styles.blob2]} />

        <View style={styles.glassCard}>
          <View style={styles.header}>
            <CustomText weight="900" style={styles.welcomeText}>
              إنشاء حساب جديد
            </CustomText>
            <CustomText weight="400" style={styles.subText}>
              سجل الآن وابدأ تجربتك الفريدة
            </CustomText>
          </View>

          <View style={styles.form}>
            {/* Full Name */}
            <View style={styles.fieldContainer}>
              <CustomText weight="700" style={styles.label}>
                الاسم الكامل
              </CustomText>
              <TextInput
                style={[styles.input, errors.fullName && styles.inputError]}
                placeholder="أدخل اسمك الكامل"
                textAlign="right"
                value={name}
                onChangeText={(text) => setName(text)}
              />
              {errors.name && (
                <CustomText style={styles.errorText}>{errors.name}</CustomText>
              )}
            </View>

            {/* Email */}
            <View style={styles.fieldContainer}>
              <CustomText weight="700" style={styles.label}>
                البريد الإلكتروني
              </CustomText>
              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                placeholder="example@mail.com"
                textAlign="right"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={(text) => setEmail(text)}
              />
              {errors.email && (
                <CustomText style={styles.errorText}>{errors.email}</CustomText>
              )}
            </View>
            {/* {address} */}
            <View style={styles.fieldContainer}>
              <CustomText weight="700" style={styles.label}>
                العنوان
              </CustomText>
              <TextInput
                style={[styles.input, errors.address && styles.inputError]}
                placeholder="عنوانك"
                textAlign="right"
                autoCapitalize="none"
                value={address}
                onChangeText={(text) => setAddress(text)}
              />
              {errors.address && (
                <CustomText style={styles.errorText}>
                  {errors.address}
                </CustomText>
              )}
            </View>
            {/* {phoneNumber} */}
            <View style={styles.fieldContainer}>
              <CustomText weight="700" style={styles.label}>
                رقم الهاتف
              </CustomText>
              <TextInput
                style={[styles.input, errors.phoneNumber && styles.inputError]}
                placeholder="رقمك"
                textAlign="right"
                autoCapitalize="none"
                value={phoneNumber}
                onChangeText={(text) => setPhone(text)}
              />
              {errors.phoneNumber && (
                <CustomText style={styles.errorText}>
                  {errors.phoneNumber}
                </CustomText>
              )}
            </View>

            {/* Password */}
            <View style={styles.fieldContainer}>
              <CustomText weight="700" style={styles.label}>
                كلمة المرور
              </CustomText>
              <TextInput
                style={[styles.input, errors.password && styles.inputError]}
                placeholder="••••••••"
                secureTextEntry
                textAlign="right"
                value={password}
                onChangeText={(text) => setPassword(text)}
              />
              {errors.password && (
                <CustomText style={styles.errorText}>
                  {errors.password}
                </CustomText>
              )}
            </View>

            {/* Confirm Password */}
            <View style={styles.fieldContainer}>
              <CustomText weight="700" style={styles.label}>
                تأكيد كلمة المرور
              </CustomText>
              <TextInput
                style={[
                  styles.input,
                  errors.confirmPassword && styles.inputError,
                ]}
                placeholder="••••••••"
                secureTextEntry
                textAlign="right"
                value={confirmPassword}
                onChangeText={(text) => setConfirmPassword(text)}
              />
              {errors.confirmPassword && (
                <CustomText style={styles.errorText}>
                  {errors.confirmPassword}
                </CustomText>
              )}
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.registerButton,
              loading && styles.registerButtonDisabled,
            ]}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <CustomText weight="800" style={styles.registerButtonText}>
                إنشاء الحساب
              </CustomText>
            )}
          </TouchableOpacity>

          <View style={styles.footer}>
            <CustomText style={styles.noAccountText}>
              لديك حساب بالفعل؟
            </CustomText>
            <TouchableOpacity
              onPress={() =>
                router.navigate("/(tabs)/TABS/Regisger_User/Login")
              }
            >
              <CustomText weight="700" style={styles.linkText}>
                تسجيل الدخول
              </CustomText>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDF4E3",
  },
  scrollContent: {
    flexGrow: 1,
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
    opacity: 0.5,
  },
  blob1: { top: -20, right: -50, backgroundColor: "#FFD3B6" },
  blob2: { bottom: 100, left: -60, backgroundColor: "#D1C4E9" },
  glassCard: {
    width: width * 0.9,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 30,
    padding: 25,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 20,
  },
  header: { alignItems: "flex-end", marginBottom: 25 },
  welcomeText: { fontSize: 24, color: "#1A1A1A" },
  subText: { fontSize: 14, color: "#7D7D7D", marginTop: 5 },
  form: { width: "100%" },
  fieldContainer: { marginBottom: 15 },
  label: {
    fontSize: 14,
    color: "#4A4A4A",
    marginBottom: 5,
    textAlign: "right",
  },
  input: {
    backgroundColor: "#F2F2F7",
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#E5E5EA",
  },
  inputError: { borderColor: "#FF4757" },
  errorText: {
    color: "#FF4757",
    fontSize: 11,
    marginTop: 4,
    textAlign: "right",
  },
  registerButton: {
    backgroundColor: "#2D3436",
    height: 55,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  registerButtonDisabled: { opacity: 0.6 },
  registerButtonText: { color: "#FFF", fontSize: 16 },
  footer: {
    flexDirection: "row-reverse",
    justifyContent: "center",
    marginTop: 20,
    gap: 5,
  },
  noAccountText: { color: "#7D7D7D" },
  linkText: { color: "#FFA45B" },
});
