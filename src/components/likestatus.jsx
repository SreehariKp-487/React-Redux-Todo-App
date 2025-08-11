import React, { useState } from 'react';

function LikeStatus() {
const [liked, setLiked] = useState(false);

  return (
    <div>
      <button onClick={()=>setLiked(!liked)}>{liked ? 'You liked this!' : 'Click to like'}</button>
    </div>
  );
}

export default LikeStatus;
