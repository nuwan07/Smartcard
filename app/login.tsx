import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // 🔐 Basic validation (PoC level)
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    // ✅ PoC success (later connect backend)
    router.replace("/home");
  };

  return (
    <View style={styles.container}>
      {/* 🔹 Background Image */}
      <ImageBackground
        source={require("../assets/images/login.jpg")}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />

      {/* 🔹 Overlay + Content */}
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.card}>
          <Text style={styles.title}>Welcome Back</Text>

          <TextInput
            placeholder="Email"
            placeholderTextColor="#ccc"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <TextInput
            placeholder="Password"
            placeholderTextColor="#ccc"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />

          {/* ✅ LOGIN BUTTON */}
          <TouchableOpacity style={styles.button} onPress={() => router.push("/home")}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          {/* Create account */}
          <TouchableOpacity onPress={() => router.push("/signup")}>
            <Text style={styles.link}>Create Account</Text>
          </TouchableOpacity>

          {/* Back */}
          <TouchableOpacity onPress={() => router.replace("/welcome")}>
            <Text style={styles.back}>← Back to Welcome</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 420, // responsive on web
  },
  title: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  input: {
    height: 50,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#3a5f4b",
    paddingHorizontal: 15,
    color: "#fff",
    marginBottom: 15,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  button: {
    backgroundColor: "#1e7f5c",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  link: {
    color: "#d0e6dc",
    textAlign: "center",
    marginTop: 20,
  },
  back: {
    color: "#d0e6dc",
    textAlign: "center",
    marginTop: 15,
  },
});
