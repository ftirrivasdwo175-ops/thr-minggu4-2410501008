import React, { useContext, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { WalletContext } from "../context/WalletContext";
import AddTransactionScreen from "./AddTransactionScreen";
import TransactionItem from "../components/TransactionItem";
import useWallet from "../hooks/useWallet";
import { ThemeContext } from "../context/ThemeContext";

export default function HomeScreen() {
  const { state } = useContext(WalletContext);
  const { income, expense, balance } = useWallet();
  const { theme, toggleTheme } = useContext(ThemeContext);

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filteredData = state.transactions.filter((item) => {
    const matchType = filter === "all" ? true : item.type === filter;

    const matchSearch =
      item.title?.toLowerCase().includes(search.toLowerCase()) ||
      item.type.toLowerCase().includes(search.toLowerCase());

    return matchType && matchSearch;
  });

  // 🔔 FAKE NOTIFICATION (AMAN 100%)
  const showReminder = () => {
    Alert.alert("💰 Reminder", "Jangan lupa catat transaksi hari ini!", [
      { text: "OK" },
    ]);
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
        padding: 15,
        marginTop: 40,
      }}
    >
      {/* 🔔 BUTTON REMINDER */}
      <TouchableOpacity
        onPress={showReminder}
        style={{
          backgroundColor: "#FFA500",
          padding: 10,
          borderRadius: 10,
          marginBottom: 10,
        }}
      >
        <Text style={{ textAlign: "center", color: "white" }}>🔔 Reminder</Text>
      </TouchableOpacity>

      {/* HEADER */}
      <View
        style={{
          backgroundColor: "#00AA13",
          padding: 20,
          borderRadius: 20,
          marginBottom: 15,
        }}
      >
        <Text style={{ color: "#d0f5d8", fontSize: 14 }}>Saldo Kamu</Text>

        <Text
          style={{
            color: "white",
            fontSize: 32,
            fontWeight: "bold",
            marginVertical: 5,
          }}
        >
          Rp {balance}
        </Text>

        <View style={{ flexDirection: "row", marginTop: 10 }}>
          <Text style={{ color: "#c8ffd0", marginRight: 20 }}>+ {income}</Text>
          <Text style={{ color: "#ffd6d6" }}>- {expense}</Text>
        </View>
      </View>

      {/* SEARCH */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#eee",
          borderRadius: 15,
          paddingHorizontal: 10,
          marginBottom: 10,
        }}
      >
        <TextInput
          placeholder="Cari transaksi..."
          value={search}
          onChangeText={setSearch}
          style={{ flex: 1, padding: 10 }}
        />

        {search !== "" && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Text style={{ fontSize: 18 }}>❌</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* DARK MODE */}
      <TouchableOpacity
        onPress={toggleTheme}
        style={{ marginBottom: 10, alignSelf: "flex-end" }}
      >
        <Text style={{ color: theme.colors.text }}>
          {theme.isDark ? "☀️ Light" : "🌙 Dark"}
        </Text>
      </TouchableOpacity>

      {/* FILTER */}
      <View
        style={{
          flexDirection: "row",
          backgroundColor: "#e0e0e0",
          borderRadius: 10,
          padding: 5,
          marginBottom: 10,
        }}
      >
        {["all", "income", "expense"].map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => setFilter(item)}
            style={{
              flex: 1,
              backgroundColor: filter === item ? "#00AA13" : "transparent",
              padding: 8,
              borderRadius: 8,
            }}
          >
            <Text
              style={{
                textAlign: "center",
                color: filter === item ? "white" : "black",
              }}
            >
              {item === "all"
                ? "Semua"
                : item === "income"
                  ? "Masuk"
                  : "Keluar"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* LIST */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <TransactionItem item={item} />}
      />

      {/* FORM */}
      <AddTransactionScreen />
    </View>
  );
}
