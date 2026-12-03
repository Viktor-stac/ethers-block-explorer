import { useEffect, useState } from "react";
import { ethers } from "ethers";
import './App.css';
import BalanceReader from "./BalanceReader";
import BlockExplorer from "./BlockExplorer";
import VendingMachine from "./VendingMachine";
import WethReader from "./WethReader";


const providerUrl = 'https://ethereum-sepolia-rpc.publicnode.com';
const provider = new ethers.JsonRpcProvider(providerUrl);

function App() {
  const [network, setNetwork] = useState(null);

  useEffect(() => {
    provider.getNetwork().then((n) => {
      console.log(n);
      setNetwork(n);
    }).catch(console.error);
  }, []);

  return (
    <>
      <div className="container">
        Network: {network ? `${network.name} (chainId ${network.chainId})` : "connecting..."}
      </div>
      <BalanceReader provider={provider} />
      <BlockExplorer provider={provider} />
      <VendingMachine provider={provider} />
      <WethReader provider={provider} />
    </>
  );
}

export default App;
