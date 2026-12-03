import { useState } from 'react';
import { ethers } from 'ethers';

function Transaction({ hash, provider }) {
  const [open, setOpen] = useState(false);
  const [tx, setTx] = useState();

  async function toggle() {
    const next = !open;
    setOpen(next);
    if (next && !tx) {
      try {
        setTx(await provider.getTransaction(hash));
      } catch (err) {
        console.log(err);
      }
    }
  }

  return (
    <div className="tx">
      <button onClick={toggle}>Tx {hash}</button>
      {open && tx && (
        <div className="details">
          <p>From: {tx.from}</p>
          <p>To: {tx.to}</p>
          <p>Value: {ethers.formatEther(tx.value)} ETH</p>
          <p>Nonce: {tx.nonce}</p>
          <p>Gas limit: {tx.gasLimit.toString()}</p>
        </div>
      )}
      {open && !tx && <div className="details">Loading...</div>}
    </div>
  );
}

export default Transaction;
