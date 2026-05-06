import { useState } from "react";
import MissionRoom from "./components/MissionRoom";

export default function App() {
  const [activeBranchId, setActiveBranchId] = useState("tighter-refunds");
  return (
    <div style={{ width: "100vw", height: "100vh", overflow: "hidden" }}>
      <MissionRoom
        activeBranchId={activeBranchId}
        onPickBranch={setActiveBranchId}
      />
    </div>
  );
}
