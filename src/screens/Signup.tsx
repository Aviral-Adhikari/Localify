import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import auth from "@react-native-firebase/auth";

export default function Signup({
  goBack,
  goLogin,
}: {
  goBack: () => void;
  goLogin: () => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async () => {
    try {
      await auth().createUserWithEmailAndPassword(email, password);
      console.log("✅ Account created");
      goBack();
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>

      <Text style={styles.helper}>Already have a account</Text>
      <TouchableOpacity style={styles.linkButton} onPress={goLogin}>
        <Text style={styles.linkText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={goBack}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24 },
  title: { fontSize: 24, fontWeight: "700", textAlign: "center", marginBottom: 20 },
  input: { borderBottomWidth: 1, marginBottom: 20 },
  button: {
    backgroundColor: "#7425eb",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "700" },
  helper: { textAlign: "center", marginTop: 16, color: "#555" },
  linkButton: {
    marginTop: 6,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#7425eb",
    backgroundColor: "#fff",
  },
  linkText: { color: "#7425eb", fontWeight: "700", fontSize: 12 },
  back: { textAlign: "center", marginTop: 15, color: "#2563EB" },
  error: { color: "red", textAlign: "center", marginBottom: 10 },
});
