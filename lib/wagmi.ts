import { createConfig, http } from "wagmi";
import { avalancheFuji } from "wagmi/chains";
import { walletConnect, metaMask } from "wagmi/connectors";

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "demo-project-id";

export const wagmiConfig = createConfig({
  chains: [avalancheFuji],
  connectors: [
    metaMask(),
    walletConnect({
      projectId,
      metadata: {
        name: "Avalon Rift",
        description: "Cashflow dashboard on Avalanche Fuji",
        url: "http://localhost:3000",
        icons: ["https://avatars.githubusercontent.com/u/37784886"]
      }
    })
  ],
  transports: {
    [avalancheFuji.id]: http("https://api.avax-test.network/ext/bc/C/rpc")
  }
});
