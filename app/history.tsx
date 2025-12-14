import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";

export default function TravelHistory() {
  const router = useRouter();

  // 🔹 20 Dummy Travel Records
  const historyData = Array.from({ length: 20 }, (_, index) => ({
    id: index.toString(),
    from: "Colombo Fort",
    to: "Kandy",
    date: `2025-01-${(index % 28) + 1}`,
    fare: "LKR 350.00",
  }));

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.route}>
          {item.from} → {item.to}
        </Text>
        <Text style={styles.fare}>{item.fare}</Text>
      </View>

      <Text style={styles.date}>Travel Date: {item.date}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Travel History</Text>

        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={historyData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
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
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    color: "#ffffff",
    fontWeight: "bold",
    marginBottom: 8,
  },
  back: {
    color: "#9bb7a7",
    fontSize: 14,
  },

  /* List */
  list: {
    paddingBottom: 20,
  },

  /* Card */
  card: {
    backgroundColor: "#162c22",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,

    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.25,
        shadowRadius: 5,
      },
      android: {
        elevation: 4,
      },
    }),
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  route: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },

  fare: {
    color: "#3fdc9c",
    fontSize: 15,
    fontWeight: "bold",
  },

  date: {
    color: "#9bb7a7",
    fontSize: 13,
  },
});
