import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { pertemuanList } from "../data/scheduleData";

// Komponen item untuk setiap pertemuan
function MeetingItem({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>
        {item.matkul} — Pertemuan {item.pertemuanKe}
      </Text>
      <Text style={styles.cardSubtitle}>
        {item.topik} · {item.tanggal}
      </Text>
    </View>
  );
}

// Komponen pemisah antar item (ItemSeparatorComponent)
function Separator() {
  return <View style={styles.separator} />;
}

// Komponen header di atas daftar (ListHeaderComponent)
function ListHeader() {
  return (
    <View style={styles.listHeader}>
      <Text style={styles.listHeaderTitle}>Daftar Pertemuan</Text>
      <Text style={styles.listHeaderSubtitle}>
        Total {pertemuanList.length} pertemuan · Semester Ganjil
      </Text>
    </View>
  );
}

// Komponen tampilan jika data kosong (ListEmptyComponent)
function ListEmpty() {
  return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>Belum ada data pertemuan.</Text>
    </View>
  );
}

export default function MeetingsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
      </View>

      <FlatList
        data={pertemuanList}
        keyExtractor={(item) => item.id} // key unik per item pertemuan
        renderItem={({ item }) => <MeetingItem item={item} />}
        ItemSeparatorComponent={Separator}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={styles.listContent}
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
  listContent: { padding: 16, flexGrow: 1 },
  listHeader: { marginBottom: 12 },
  listHeaderTitle: { fontSize: 15, fontWeight: "700", color: "#1A1D22" },
  listHeaderSubtitle: { fontSize: 12.5, color: "#6B7280", marginTop: 2 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E5E8EC",
  },
  cardTitle: { fontSize: 14, fontWeight: "700", color: "#1A1D22", marginBottom: 4 },
  cardSubtitle: { fontSize: 12.5, color: "#6B7280" },
  separator: { height: 10 },
  emptyContainer: { padding: 24, alignItems: "center" },
  emptyText: { fontSize: 13, color: "#9CA3AF" },
});
