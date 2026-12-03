import { useState, useEffect } from "react";
import { ethers } from "ethers";

const wethAddress = "0xfFf9976782d46CC05630D1f6eBAb18b2324d6B14";
const abi = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)"
];

function WethReader({ provider }) {
  const [info, setInfo] = useState(null);
  const [holder, setHolder] = useState("");
  const [holderBalance, setHolderBalance] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const c = new ethers.Contract(wethAddress, abi, provider);
        const [name, symbol, decimals, totalSupply] = await Promise.all([
          c.name(), c.symbol(), c.decimals(), c.totalSupply()
        ]);
        setInfo({ name, symbol, decimals: Number(decimals), totalSupply: ethers.formatUnits(totalSupply, decimals) });
      } catch (e) {
        setError(e.message);
      }
    }
    load();
  }, []);

  async function onChange(evt) {
    const value = evt.target.value;
    setHolder(value);
    try {
      const c = new ethers.Contract(wethAddress, abi, provider);
      const bal = await c.balanceOf(value);
      setHolderBalance(ethers.formatUnits(bal, info.decimals));
    } catch (e) {
      setHolderBalance("");
    }
  }

  return (
    <div className="container">
      <h1>WETH Contract Reader</h1>
      <p>Contract: {wethAddress}</p>
      {error && <p className="error">{error}</p>}
      {info && (
        <>
          <p>Name: {info.name}</p>
          <p>Symbol: {info.symbol}</p>
          <p>Decimals: {info.decimals}</p>
          <p>Total supply: {info.totalSupply} {info.symbol}</p>
          <label>Holder address:
            <input placeholder="0x..." value={holder} onChange={onChange} />
          </label>
          <div className="balance">Balance: {holderBalance || "-"} {info.symbol}</div>
        </>
      )}
    </div>
  );
}

export default WethReader;
