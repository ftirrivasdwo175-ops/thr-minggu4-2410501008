import React, { useState, useContext } from "react";
import { View, TextInput, Text, TouchableOpacity } from "react-native";
import { WalletContext } from "../context/WalletContext";

export default function AddTransactionScreen() {
  const { dispatch } = useContext(WalletContext);

  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const [title, setTitle] = useState(""); // ✅ TAMBAHAN

  const handleAdd = () => {
    if (!amount) return;

    dispatch({
      type: type === "income" ? "ADD_INCOME" : "ADD_EXPENSE",
      payload: {
        id: Date.now(),
        type,
        amount: parseInt(amount),
        title: title, // ✅ TAMBAHAN
      },
    });

    setAmount("");
    setTitle(""); // ✅ TAMBAHAN
  };

  return (
    <View
      style={{
        marginTop: 20,
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 12,
        elevation: 3,
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "bold", marginBottom: 10 }}>
        Tambah Transaksi
      </Text>

      {/* ✅ INPUT NAMA */}
      <TextInput
        placeholder="Nama transaksi (contoh: Makan, Gaji)"
        value={title}
        onChangeText={setTitle}
        style={{
          borderWidth: 1,
          borderColor: "#ddd",
          borderRadius: 10,
          padding: 10,
          marginBottom: 10,
        }}
      />

      <TextInput
        placeholder="Masukkan jumlah"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={{
          borderWidth: 1,
          borderColor: "#ddd",
          borderRadius: 10,
          padding: 10,
          marginBottom: 10,
        }}
      />

      <View style={{ flexDirection: "row", marginBottom: 10 }}>
        <TouchableOpacity
          onPress={() => setType("income")}
          style={{
            flex: 1,
            backgroundColor: type === "income" ? "#4CAF50" : "#ddd",
            padding: 10,
            borderRadius: 10,
            marginRight: 5,
          }}
        >
          <Text style={{ textAlign: "center", color: "white" }}>Pemasukan</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setType("expense")}
          style={{
            flex: 1,
            backgroundColor: type === "expense" ? "#F44336" : "#ddd",
            padding: 10,
            borderRadius: 10,
          }}
        >
          <Text style={{ textAlign: "center", color: "white" }}>
            Pengeluaran
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={handleAdd}
        style={{
          backgroundColor: "#2196F3",
          padding: 12,
          borderRadius: 10,
        }}
      >
        <Text
          style={{
            textAlign: "center",
            color: "white",
            fontWeight: "bold",
          }}
        >
          Simpan
        </Text>
      </TouchableOpacity>
    </View>
  );
}
