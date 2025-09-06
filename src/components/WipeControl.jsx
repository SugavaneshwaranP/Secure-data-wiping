import React, { useState } from 'react';

function WipeControl() {
  const [status, setStatus] = useState('');

  const startWipe = async () => {
    try {
      const result = await invoke('start_wipe');
      setStatus(result ? 'Wipe completed' : 'Wipe failed');
    } catch (e) {
      setStatus('Error: ' + e);
    }
  };

  return (
    <div>
      <button onClick={startWipe}>Start Wipe</button>
      <p>{status}</p>
    </div>
  );
}

export default WipeControl;
