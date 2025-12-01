import {
  clubHeads,
  marketingHead,
  publicityHead,
  stramingHead,
  creativesHead,
  exHeads,
  coreTeam,
  socialMediaHead,
  eSportsHead,
  battleRoyal,
  headOfTechnicals,
} from "./teamInfo";
import TeamContainer from "./TeamContainer";

let info = [
  {
    team: [
      ...clubHeads,
      ...marketingHead,
      ...publicityHead,
      ...stramingHead,
      ...battleRoyal,
      ...headOfTechnicals,
      ...eSportsHead,
      ...socialMediaHead,
      ...creativesHead,
    ],
    title: "Current Heads",
  },
  {
    team: [...exHeads],
    title: "Ex Heads",
  },
  {
    team: [...coreTeam],
    title: "Core Team",
  },
];
export default function AllTeam() {
  return (
    <>
      <div className="all-team">
        {info.map((teamSection, idx) => {
          return (
            <TeamContainer
              info={teamSection.team}
              title={teamSection.title}
              key={idx}
            />
          );
        })}
      </div>
    </>
  );
}
