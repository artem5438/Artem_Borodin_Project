import { ApolloProvider } from "@apollo/client/react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { client } from "./api";
import { MainNavigation } from "./navigation/MainNavigation";

function App() {
  return (
    <ApolloProvider client={client}>
      <SafeAreaProvider>
        <MainNavigation />
      </SafeAreaProvider>
    </ApolloProvider>
  );
}

export default App;