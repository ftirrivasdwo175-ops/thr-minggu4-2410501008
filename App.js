import React from "react";
import HomeScreen from "./src/screens/HomeScreen";
import { WalletProvider } from "./src/context/WalletContext";
import { ThemeProvider } from "./src/context/ThemeContext";

export default function App() {
  return (
    <ThemeProvider>
      <WalletProvider>
        <HomeScreen />
      </WalletProvider>
    </ThemeProvider>
  );
}
