import React from "react";

function FilterControls({ filter, setFilter }) {
  return (
    <div>
      <button 
        onClick={() => setFilter("all")} 
        style={{ fontWeight: filter === "all" ? "bold" : "normal" }}
      >All</button>
      
      <button 
        onClick={() => setFilter("watched")}
        style={{ fontWeight: filter === "watched" ? "bold" : "normal" }}
      >Watched</button>
      
      <button 
        onClick={() => setFilter("unwatched")}
        style={{ fontWeight: filter === "unwatched" ? "bold" : "normal" }}
      >Unwatched</button>
    </div>
  );
}

export default FilterControls;