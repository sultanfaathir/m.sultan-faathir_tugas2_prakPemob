import React from "react";
import { View, Text, SectionList, StyleSheet } from "react-native";
import { jadwalMingguan } from "../data/scheduleData";

// Item jadwal per mata kuliah
function ScheduleItem({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{item.matkul}</Text>
      <Text style={styles.cardSubtitle}>
        {item.ruang} · {item.jamMulai} – {item.jamSelesai}
      </Text>
    </View>
  );
}

// Header seksi (nama hari) — gaya berbeda dari item biasa agar terlihat jelas
function SectionHeader({ section }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{section.title}</Text>
    </View>
  );
}

export default function WeeklyScheduleScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Jadwal Mingguan</Text>
      </View>

      <SectionList
        sections={jadwalMingguan}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ScheduleItem item={item} />}
        renderSectionHeader={({ section }) => <SectionHeader section={section} />}
        ListHeaderComponent={
          <Text style={styles.listTitle}>Jadwal Kuliah Mingguan</Text>
        }
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      />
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
  listContent: { padding: 16, paddingBottom: 24 },
  listTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1A1D22",
    marginBottom: 14,
  },
  sectionHeader: {
    backgroundColor: "#2563EB",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginTop: 14,
    marginBottom: 8,
    alignSelf: "flex-start",
  },
  sectionHeaderText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E5E8EC",
  },
  cardTitle: { fontSize: 14, fontWeight: "700", color: "#1A1D22", marginBottom: 4 },
  cardSubtitle: { fontSize: 12.5, color: "#6B7280" },
});
