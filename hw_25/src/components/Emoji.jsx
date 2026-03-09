import React from 'react'

function Emoji({ emoji, onVote }) {
  return (
    <div>
      <span 
        onClick={() => onVote(emoji.id)} 
        style={{ fontSize: '40px', cursor: 'pointer', userSelect: 'none' }}
        role="button"
      >
        {emoji.symbol}
      </span>
      <span style={{ marginLeft: '10px', fontSize: '20px' }}>
        {emoji.count}
      </span>
    </div>
  );
}
export default Emoji