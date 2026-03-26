import React from "react";
import { View, Text } from "react-native";

export default function TransactionItem({ item }) {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 15,
        marginBottom: 10,
      }}
    >
      <View>
        <Text style={{ fontWeight: "bold", fontSize: 14 }}>
          {item.title || (item.type === "income" ? "Pemasukan" : "Pengeluaran")}
        </Text>

        <Text style={{ fontSize: 12, color: "#888" }}>Transaksi</Text>
      </View>

      <Text
        style={{
          fontWeight: "bold",
          color: item.type === "income" ? "#00AA13" : "#FF3B30",
          fontSize: 16,
        }}
      >
        {item.type === "income" ? "+" : "-"} Rp {item.amount}
      </Text>
    </View>
  );
}
