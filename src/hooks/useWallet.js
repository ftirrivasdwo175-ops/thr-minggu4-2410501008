import { useContext } from "react";
import { WalletContext } from "../context/WalletContext";

export default function useWallet() {
  const { state } = useContext(WalletContext);

  const income = state.transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = state.transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  return { income, expense, balance };
}
