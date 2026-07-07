import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { mataKuliahList } from "../data/scheduleData";

export default function SummaryScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Jadwal Kuliah</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Mata Kuliah Semester Ini</Text>

        {/* Rendering list menggunakan .map() pada array statis */}
        {mataKuliahList.map((matkul) => (
          <View key={matkul.id} style={styles.card}>
            <Text style={styles.cardTitle}>{matkul.nama}</Text>
            <Text style={styles.cardSubtitle}>
              {matkul.kode} · {matkul.sks} SKS · {matkul.dosen}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F6F8" },
  header: {
    paddingTop: 16,
    paddingBottom: 14,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E8EC",
  },
  headerTitle: { fontSize: 16, fontWeight: "600", color: "#1A1D22" },
  scrollContent: { padding: 16 },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1A1D22",
    marginBottom: 12,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E5E8EC",
  },
  cardTitle: { fontSize: 14, fontWeight: "700", color: "#1A1D22", marginBottom: 4 },
  cardSubtitle: { fontSize: 12.5, color: "#6B7280" },
});
