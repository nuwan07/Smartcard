import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  // Mock data (replace with backend later)
  const userName = "Passenger";
  const balance = "LKR 1,250.00";
  const cardStatus = "Active"; // Active | Blocked | Expired
  const lastTrip = "Colombo Fort → Kandy";

  // Profile initials (fallback avatar)
  const profileInitial = userName.charAt(0).toUpperCase();

  return (
    <View style={styles.container}>
      {/* Header with Profile */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Smart Card System</Text>
          <Text style={styles.headerSubtitle}>
            Welcome, {userName}
          </Text>
        </View>

        {/* Profile Avatar */}
        <TouchableOpacity
          style={styles.avatar}
          // later: router.push("/profile")
        >
          <Text style={styles.avatarText}>{profileInitial}</Text>
        </TouchableOpacity>
      </View>

      {/* Balance Card */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Available Balance</Text>
        <Text style={styles.balance}>{balance}</Text>
      </View>

      {/* Smart Card Status */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Smart Card Status</Text>

        <View style={styles.statusRow}>
          <View
            style={[
              styles.statusDot,
              cardStatus === "Active"
                ? styles.statusActive
                : styles.statusInactive,
            ]}
          />
          <Text style={styles.statusText}>{cardStatus}</Text>
        </View>
      </View>

      {/* Travel History */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Recent Travel</Text>
        <Text style={styles.tripText}>{lastTrip}</Text>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push("/history")}
        >
          <Text style={styles.secondaryButtonText}>
            View Full Travel History
          </Text>
        </TouchableOpacity>
      </View>

      {/* Main Actions */}
      <TouchableOpacity style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Buy Ticket</Text>
      </TouchableOpacity>

      {/* Logout */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => router.replace("/login")}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0e1b14",
    padding: 20,
  },

  /* Header */
  header: {
    marginBottom: 25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 24,
    color: "#ffffff",
    fontWeight: "bold",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#9bb7a7",
    marginTop: 4,
  },

  /* Avatar */
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#1e7f5c",
    justifyContent: "center",
    alignItems: "center",

    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  avatarText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },

  /* Cards */
  card: {
    backgroundColor: "#162c22",
    borderRadius: 16,
    padding: 18,
    marginBottom: 18,

    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 6,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  cardLabel: {
    color: "#9bb7a7",
    fontSize: 14,
    marginBottom: 8,
  },

  /* Balance */
  balance: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "bold",
  },

  /* Smart Card Status */
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  statusActive: {
    backgroundColor: "#3fdc9c",
  },
  statusInactive: {
    backgroundColor: "#ff6b6b",
  },
  statusText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },

  /* Travel History */
  tripText: {
    color: "#ffffff",
    fontSize: 15,
    marginBottom: 10,
  },
  secondaryButton: {
    backgroundColor: "#223f33",
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 5,
  },
  secondaryButtonText: {
    color: "#d0e6dc",
    textAlign: "center",
    fontWeight: "bold",
  },

  /* Primary Action */
  primaryButton: {
    backgroundColor: "#1e7f5c",
    paddingVertical: 15,
    borderRadius: 14,
    marginTop: 10,
  },
  primaryButtonText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  /* Logout */
  logoutButton: {
    alignSelf: "center",
    marginTop: "auto",
    paddingVertical: 14,
  },
  logoutText: {
    color: "#ffb4b4",
    fontSize: 14,
    fontWeight: "bold",
  },
});
