import { useEffect, useState } from "react";

import { getDraws }
from "../services/drawService";

import { getMatches }
from "../services/matchesService";

import { getKnockoutMatches }
from "../services/knockoutService";

function Screen() {

  const [draws, setDraws] =
    useState([]);

  const [matches, setMatches] =
    useState([]);

  const [knockoutMatches,
    setKnockoutMatches] =
    useState([]);

  useEffect(() => {

    loadData();

    const interval =
      setInterval(
        loadData,
        5000
      );

    return () =>
      clearInterval(interval);

  }, []);

  const loadData =
    async () => {

      const drawsData =
        await getDraws();

      const matchesData =
        await getMatches();

      const knockoutData =
        await getKnockoutMatches();

      setDraws(drawsData);
      setMatches(matchesData);
      setKnockoutMatches(
        knockoutData
      );

    };

  const groups =
    ["A","B","C","D"];

    const nextMatch =
  matches.find(
    (match) =>
      match.homeGoals ===
      undefined
  );

  const calculateGroupA =
  () => {

    const teams =
      draws.filter(
        (d) =>
          d.group === "A"
      );

    const table = {};

    teams.forEach((team) => {

      table[team.team] = {

        team: team.team,
        PTS: 0,
        DG: 0,

      };

    });

    matches
      .filter(
        (m) =>
          m.group === "A"
      )
      .forEach((match) => {

        const home =
          table[
            match.homeTeam
          ];

        const away =
          table[
            match.awayTeam
          ];

        if (
          !home ||
          !away
        ) return;

        home.DG +=
          match.homeGoals -
          match.awayGoals;

        away.DG +=
          match.awayGoals -
          match.homeGoals;

        if (
          match.homeGoals >
          match.awayGoals
        ) {

          home.PTS += 3;

        }

        else if (
          match.homeGoals <
          match.awayGoals
        ) {

          away.PTS += 3;

        }

        else {

          home.PTS++;
          away.PTS++;

        }

      });

    return Object.values(
      table
    ).sort((a,b)=>{

      if(
        b.PTS !== a.PTS
      )
        return (
          b.PTS - a.PTS
        );

      return (
        b.DG - a.DG
      );

    });

  };

  const calculateGroupTable =
  (group) => {

    const teams =
      draws.filter(
        (d) =>
          d.group === group
      );

    const table = {};

    teams.forEach((team) => {

      table[team.team] = {
        team: team.team,
        PTS: 0,
        DG: 0,
      };

    });

    matches
      .filter(
        (m) =>
          m.group === group
      )
      .forEach((match) => {

        const home =
          table[match.homeTeam];

        const away =
          table[match.awayTeam];

        if (!home || !away)
          return;

        home.DG +=
          match.homeGoals -
          match.awayGoals;

        away.DG +=
          match.awayGoals -
          match.homeGoals;

        if (
          match.homeGoals >
          match.awayGoals
        ) {

          home.PTS += 3;

        }

        else if (
          match.homeGoals <
          match.awayGoals
        ) {

          away.PTS += 3;

        }

        else {

          home.PTS++;
          away.PTS++;

        }

      });

    return Object.values(
      table
    ).sort((a,b)=>{

      if (
        b.PTS !== a.PTS
      )
        return (
          b.PTS - a.PTS
        );

      return (
        b.DG - a.DG
      );

    });

  };

  const groupA =
  calculateGroupTable("A");

const groupB =
  calculateGroupTable("B");

const groupC =
  calculateGroupTable("C");

const groupD =
  calculateGroupTable("D");

const groupATable =
  calculateGroupA();

const quarterResults =
  knockoutMatches.filter(
    (m)=>
      m.stage ===
      "quarterfinal"
  );

const semiResults =
  knockoutMatches.filter(
    (m)=>
      m.stage ===
      "semifinal"
  );


  const finalWinner =
    knockoutMatches.find(
      (match) =>
        match.stage ===
        "final"
    )?.winner;

    const finalMatchResult =
  knockoutMatches.find(
    (match) =>
      match.stage === "final"
  );

const runnerUp =
  finalMatchResult
    ? (
        finalMatchResult.winner ===
        finalMatchResult.homeTeam
          ? finalMatchResult.awayTeam
          : finalMatchResult.homeTeam
      )
    : null;

    

  const thirdPlaceWinner =
    knockoutMatches.find(
      (match) =>
        match.stage ===
        "third_place"
    )?.winner;

  const GroupCard =
  ({ title, table }) => (

    <div className="col-md-3">

      <div
        className="card h-100"
        style={{
          background:"#151515",
          border:"1px solid #D4AF37",
        }}
      >

        <div
          className="card-header text-center"
          style={{
            background:"#D4AF37",
            color:"#000",
            fontWeight:"bold",
          }}
        >
          Grupo {title}
        </div>

        <div className="card-body">

          <table
            className="
            table
            table-dark
            table-sm"
          >

            <tbody>

              {table.map(
                (team,index) => (

                  <tr
                    key={team.team}
                  >

                    <td>
                      {index+1}
                    </td>

                    <td>
                      {team.team}
                    </td>

                    <td>
                      {team.PTS}
                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

);

  return (

    <div
      style={{
       background:"#000",
    minHeight:"100vh",
    color:"white",
    padding:"20px",
      }}
    >

      <h1
        className="text-center mb-4"
        style={{
          color:"#D4AF37",
          fontSize:"4rem",
          fontWeight:"bold",
        }}
      >
        🏆 COPA FC26
      </h1>

      <div className="row mb-4">
        <div className="row mb-4">

  <GroupCard
    title="A"
    table={groupA}
  />

  <GroupCard
    title="B"
    table={groupB}
  />

  <GroupCard
    title="C"
    table={groupC}
  />

  <GroupCard
    title="D"
    table={groupD}
  />

</div>
<div
  className="card mb-4"
  style={{
    background:"#151515",
    border:"1px solid #D4AF37",
  }}
>
<div
  className="card-header text-center"
  style={{
    background:"#D4AF37",
    color:"#000",
    fontWeight:"bold",
  }}
>
  ⚽ Próximo Partido
</div>

<div
  className="card-body text-center"
>
  <h2  style={{color:"#D4AF37", fontWeight:"bold" }}>

    {
      nextMatch
      ? nextMatch.homeTeam
      : "-"
    }

    {"  VS  "}

    {
      nextMatch
      ? nextMatch.awayTeam
      : "-"
    }

  </h2>

</div>

</div>

<div
  className="card mb-4"
  style={{
    background:"#151515",
    border:"1px solid #D4AF37",
  }}
>
<div
  className="card-header"
  style={{
    background:"#D4AF37",
    color:"#000",
    fontWeight:"bold",
  }}
>
  🏆 Bracket FC26
</div>

<div className="card-body">

  <div className="row">

    <div className="col">

      <h5  style={{color:"#D4AF37",fontWeight:"bold"}}>Cuartos</h5>

      {quarterResults.map(
        (match)=>(
          <div
            key={match.id}
             style={{ color:"#fcfaf1da" }}
          >
            {match.homeTeam}
            {" vs "}
            {match.awayTeam}
          </div>
        )
      )}

    </div>

    <div className="col">

      <h5  style={{color:"#D4AF37", fontWeight:"bold"}}>Semifinales</h5>

      {semiResults.map(
        (match)=>(
          <div
            key={match.id}
            style={{ color:"#fcfaf1da" }}
          >
            {match.homeTeam}
            {" vs "}
            {match.awayTeam}
          </div>
        )
      )}

    </div>

  </div>

</div>

</div>


<div
  className="card"
  style={{
    background:"#151515",
    border:"1px solid #D4AF37",
  }}
>
<div
  className="card-header"
  style={{
    background:"#D4AF37",
    color:"#000",
    fontWeight:"bold",
  }}
>
  🏆 Podio FC26
</div>

<div
  className="
  card-body
  text-center"
>

  <h1
    style={{
      color:"#FFD700"
    }}
  >
    🥇 {finalWinner || "Pendiente"}
  </h1>

  <h2
    style={{
      color:"#C0C0C0"
    }}
  >
    🥈 {runnerUp || "Pendiente"}
  </h2>

  <h3
    style={{
      color:"#CD7F32"
    }}
  >
    🥉 {thirdPlaceWinner || "Pendiente"}
  </h3>

</div>
</div>

        
</div>


    </div>

  );

}

export default Screen;