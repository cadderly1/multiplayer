import { BRANCHES, ROOMS } from "../data/fixtures";
import { C, consoleSans } from "../theme";
import CenterFeed from "./CenterFeed";
import LeftSidebar from "./LeftSidebar";
import RightRail from "./RightRail";

interface MissionRoomProps {
  activeBranchId: string;
  onPickBranch: (id: string) => void;
}

export default function MissionRoom({ activeBranchId, onPickBranch }: MissionRoomProps) {
  const room = ROOMS[0];
  const branch = BRANCHES.find((b) => b.id === activeBranchId) ?? BRANCHES[1];
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: C.bg,
        color: C.ink,
        fontFamily: consoleSans,
        fontSize: 13,
        lineHeight: 1.45,
        display: "grid",
        gridTemplateColumns: "260px 1fr 380px",
      }}
    >
      <LeftSidebar
        activeRoomId={room.id}
        activeBranchId={branch.id}
        onPickBranch={onPickBranch}
      />
      <CenterFeed room={room} branch={branch} />
      <RightRail branch={branch} />
    </div>
  );
}
