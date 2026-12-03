import React, { useState, useEffect } from 'react';
import Transaction from './Transaction';

function Block({ blocknum, provider }) {
  const [open, setOpen] = useState(false);
  const [block, setBlock] = useState();

  function toggle() { setOpen(!open); }

  useEffect(() => {
    async function getBlock() {
      const blockInfo = await provider.getBlock(blocknum);
      console.log(blockInfo);
      setBlock(blockInfo);
    }
    if (blocknum > 0) { getBlock(); }
  }, [blocknum]);

  return (
    <div>
      <hr />
      <button onClick={toggle}>Block # {blocknum}</button>
      {open && block &&
        <div className="details">
          <p>Block hash: {block.hash}</p>
          <p>Parent hash: {block.parentHash}</p>
          <p>Timestamp: {new Date(block.timestamp * 1000).toLocaleString()}</p>
          <p>Transactions: {block.transactions.length}</p>
          {block.transactions.map((hash) => (
            <Transaction key={hash} hash={hash} provider={provider} />
          ))}
        </div>}
    </div>
  );
}

export default Block;
