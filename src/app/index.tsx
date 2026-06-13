import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Photo = {
  id: number;
  title: string;
};

export default function Index() {
  const [data, setData] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/photos?_limit=200")
      .then((response) => response.json())
      .then((json: Photo[]) => setData(json))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>📸 Photo Gallery</Text>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        data.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.id}>#{item.id}</Text>
            <Text style={styles.title}>{item.title}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f4f4f4",
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  id: {
    fontSize: 12,
    color: "#666",
    marginBottom: 6,
  },
  title: {
    fontSize: 16,
    color: "#222",
    lineHeight: 22,
  },
});