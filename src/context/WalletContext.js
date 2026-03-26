import React, { createContext, useReducer } from "react";
import { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// bikin context
export const WalletContext = createContext();

// state awal
const initialState = {
  transactions: [],
};

// reducer (logika utama)
function walletReducer(state, action) {
  switch (action.type) {
    case "ADD_INCOME":
      return {
        ...state,
        transactions: [...state.transactions, action.payload],
      };

    case "ADD_EXPENSE":
      return {
        ...state,
        transactions: [...state.transactions, action.payload],
      };

    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter(
          (item) => item.id !== action.payload,
        ),
      };

    case "SET_TRANSACTIONS":
      return {
        ...state,
        transactions: action.payload,
      };

    default:
      return state;
  }
}

// provider
export const WalletProvider = ({ children }) => {
  const [state, dispatch] = useReducer(walletReducer, initialState);

  // ambil data saat app dibuka
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await AsyncStorage.getItem("transactions");
      if (data !== null) {
        dispatch({ type: "SET_TRANSACTIONS", payload: JSON.parse(data) });
      }
    } catch (error) {
      console.log(error);
    }
  };

  // simpan data tiap berubah
  useEffect(() => {
    AsyncStorage.setItem("transactions", JSON.stringify(state.transactions));
  }, [state.transactions]);

  return (
    <WalletContext.Provider value={{ state, dispatch }}>
      {children}
    </WalletContext.Provider>
  );
};

