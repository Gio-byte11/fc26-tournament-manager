import { useEffect, useState } from "react";

import { getDraws } from "../services/drawService";
import { getMatches } from "../services/matchesService";

import BracketMatch from
"../components/knockout/BracketMatch";

import
"../components/knockout/Bracket.css";

import {
  getKnockoutMatches,
  createKnockoutMatch,
} from "../services/knockoutService";

import useAdmin
from "../hooks/useAdmin";

function Knockout() {

   const isAdmin =
          useAdmin();

  const [draws, setDraws] =
    useState([]);

  const [matches, setMatches] =
    useState([]);

  const [knockoutMatches,
  setKnockoutMatches] =
  useState([]);

  const [scores,
  setScores] =
  useState({});

  useEffect(() => {

  loadData();
  loadKnockoutMatches();

}, []);

  const loadData = async () => {

    const drawsData =
      await getDraws();

    const matchesData =
      await getMatches();

    setDraws(drawsData);
    setMatches(matchesData);

  };

  const loadKnockoutMatches =
  async () => {

    const data =
      await getKnockoutMatches();

    setKnockoutMatches(data);

  };

  const calculateGroupTable =
    (group) => {

      const teams =
        draws.filter(
          (d) =>
            d.group === group
        );

      const standings = {};

      teams.forEach((team) => {

        standings[team.team] = {

          team: team.team,

          PJ: 0,
          PG: 0,
          PE: 0,
          PP: 0,

          GF: 0,
          GC: 0,

          DG: 0,
          PTS: 0,

        };

      });

      matches
        .filter(
          (match) =>
            match.group === group
        )
        .forEach((match) => {

          const home =
            standings[
              match.homeTeam
            ];

          const away =
            standings[
              match.awayTeam
            ];

          if (
            !home ||
            !away
          )
            return;

          home.PJ++;
          away.PJ++;

          home.GF +=
            match.homeGoals;

          home.GC +=
            match.awayGoals;

          away.GF +=
            match.awayGoals;

          away.GC +=
            match.homeGoals;

          if (
            match.homeGoals >
            match.awayGoals
          ) {

            home.PG++;
            home.PTS += 3;

            away.PP++;

          }

          else if (
            match.homeGoals <
            match.awayGoals
          ) {

            away.PG++;
            away.PTS += 3;

            home.PP++;

          }

          else {

            home.PE++;
            away.PE++;

            home.PTS++;
            away.PTS++;

          }

        });

      Object.values(
        standings
      ).forEach((team) => {

        team.DG =
          team.GF -
          team.GC;

      });

      return Object.values(
        standings
      ).sort((a, b) => {

        if (
          b.PTS !== a.PTS
        )
          return (
            b.PTS - a.PTS
          );

        if (
          b.DG !== a.DG
        )
          return (
            b.DG - a.DG
          );

        return (
          b.GF - a.GF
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

  const quarterFinals = [

    {
      match: 1,
      home:
        groupA[0]?.team,
      away:
        groupB[1]?.team,
    },

    {
      match: 2,
      home:
        groupB[0]?.team,
      away:
        groupA[1]?.team,
    },

    {
      match: 3,
      home:
        groupC[0]?.team,
      away:
        groupD[1]?.team,
    },

    {
      match: 4,
      home:
        groupD[0]?.team,
      away:
        groupC[1]?.team,
    },

  ];

   const quarterWinners =
   knockoutMatches
    .filter(
      (match) =>
        match.stage ===
        "quarterfinal"
    )
    .sort(
      (a, b) =>
        a.matchNumber -
        b.matchNumber
    );

    const semiWinners =
  knockoutMatches
    .filter(
      (match) =>
        match.stage ===
        "semifinal"
    )
    .sort(
      (a, b) =>
        a.matchNumber -
        b.matchNumber
    );

    const semiLosers =
  knockoutMatches
    .filter(
      (match) =>
        match.stage ===
        "semifinal"
    )
    .sort(
      (a, b) =>
        a.matchNumber -
        b.matchNumber
    )
    .map(
      (match) =>
        match.winner ===
        match.homeTeam
          ? match.awayTeam
          : match.homeTeam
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

    const semiFinals = [

  {
    match: 1,

    home:
      quarterWinners[0]
        ?.winner,

    away:
      quarterWinners[1]
        ?.winner,
  },

  {
    match: 2,

    home:
      quarterWinners[2]
        ?.winner,

    away:
      quarterWinners[3]
        ?.winner,
  },

];
const finalMatch = {

  home:
    semiWinners[0]
      ?.winner,

  away:
    semiWinners[1]
      ?.winner,

};

const thirdPlaceMatch = {

  home:
    semiLosers[0],

  away:
    semiLosers[1],

};

const quarterResults =
  knockoutMatches.filter(
    (match) =>
      match.stage ===
      "quarterfinal"
  );

const semiResults =
  knockoutMatches.filter(
    (match) =>
      match.stage ===
      "semifinal"
  );

  

const finalResult =
  knockoutMatches.find(
    (match) =>
      match.stage ===
      "final"
  );

  const saveQuarterFinal =
  async (game) => {

    const homeGoals =
      Number(
        scores[
          `${game.match}-home`
        ] || 0
      );

    const awayGoals =
      Number(
        scores[
          `${game.match}-away`
        ] || 0
      );

    if (
      homeGoals === awayGoals
    ) {
      alert(
        "En eliminatorias no puede haber empate."
      );
      return;
    }

    const winner =
      homeGoals > awayGoals
        ? game.home
        : game.away;


    const existingMatch =
    knockoutMatches.find(
    (match) =>
      match.stage === "quarterfinal" &&
      match.matchNumber === game.match
    );

    if (existingMatch) {

      alert(
        "Ese partido ya fue registrado."
      );

      return;
    }

    await createKnockoutMatch({

      stage:
        "quarterfinal",

      matchNumber:
        game.match,

      homeTeam:
        game.home,

      awayTeam:
        game.away,

      homeGoals,

      awayGoals,

      winner,

    });

    await loadKnockoutMatches();

    alert(
      "Resultado guardado"
    );

  };

  const saveKnockoutMatch =
  async (
    game,
    stage,
    matchNumber
  ) => {

    const homeGoals =
      Number(
        scores[
          `${stage}-${matchNumber}-home`
        ] || 0
      );

    const awayGoals =
      Number(
        scores[
          `${stage}-${matchNumber}-away`
        ] || 0
      );

    if (
      homeGoals === awayGoals
    ) {
      alert(
        "No puede haber empate."
      );
      return;
    }

    const winner =
      homeGoals > awayGoals
        ? game.home
        : game.away;

    const existingMatch =
  knockoutMatches.find(
    (match) =>
      match.stage === stage &&
      match.matchNumber === matchNumber
  );

if (existingMatch) {

  alert(
    "Ese partido ya fue registrado."
  );

  return;
}

    await createKnockoutMatch({

      stage,

      matchNumber,

      homeTeam:
        game.home,

      awayTeam:
        game.away,

      homeGoals,

      awayGoals,

      winner,

    });

    await loadKnockoutMatches();

  };

  return (
    <div>

      <h2
        className="mb-4"
        style={{
          color:"#D4AF37",
        }}
      >
        🏆 Eliminatorias
      </h2>

      <div
        className="card shadow"
        style={{
          background:"#151515",
          border:
          "1px solid #D4AF37",
        }}
      >

        <div
          className="card-header"
          style={{
            background:
            "#D4AF37",
            color:"#000",
            fontWeight:
            "bold",
          }}
        >
          Cuartos de Final
        </div>

        <div className="card-body">

          {quarterFinals.map(
            (game) => (

              <div
                key={
                  game.match
                }
                className="
                d-flex
                justify-content-between
                align-items-center
                p-3
                mb-3
                border
                rounded"
              >

                <div>

                  <strong style={{
                    color: "#D4AF37",
                    fontSize: "1.1rem",
                    fontWeight: "700",
                  }}>
                    Partido {
                      game.match
                    }
                  </strong>

                </div>

               <div
  className="
  d-flex
  align-items-center
  gap-2"
>

  <strong
  style={{
    color: "#D4AF37",
    fontSize: "1.1rem",
    fontWeight: "700",
  }}
>
  {game.home}
</strong>

  <input
    type="number"
    className="form-control"
    style={{
      width:"70px"
    }}
    onChange={(e)=>
      setScores({
        ...scores,
        [`${game.match}-home`]:
        e.target.value
      })
    }
  />

  <span style={{
    color: "#D4AF37",
    fontSize: "1.1rem",
    fontWeight: "700",
  }}>
    VS
  </span>

  <input
    type="number"
    className="form-control"
    style={{
      width:"70px"
    }}
    onChange={(e)=>
      setScores({
        ...scores,
        [`${game.match}-away`]:
        e.target.value
      })
    }
  />

  <strong
  style={{
    color: "#D4AF37",
    fontSize: "1.1rem",
    fontWeight: "700",
  }}
>
  {game.away}
</strong>

</div>


{
   isAdmin && (
      <button
        className="btn btn-sm"
        style={{
          background:"#D4AF37",
          color:"#000",
        }}
        onClick={() =>
          saveQuarterFinal(game)
        }
      >
        Guardar
      </button>
   )
}




              </div>

              

              

            )
          )}

          

        </div>

        

      </div>

<div
  className="card shadow mt-4"
  style={{
    background:"#151515",
    border:
      "1px solid #D4AF37",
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
    Semifinales
  </div>

  <div className="card-body">

    {semiFinals.map(
  (game) => (

    <div
      key={game.match}
      className="
      d-flex
      justify-content-between
      align-items-center
      p-3
      mb-3
      border
      rounded"
    >

      <div>

        <strong style={{
            color:"#D4AF37"
          }}>
          SF {game.match}
        </strong>

      </div>

      <div
        className="
        d-flex
        align-items-center
        gap-2"
      >

        <strong
          style={{
            color:"#D4AF37"
          }}
        >
          {game.home}
        </strong>

        <input
          type="number"
          className="form-control"
          style={{
            width:"70px"
          }}
          onChange={(e)=>
            setScores({
              ...scores,
              [`semifinal-${game.match}-home`]:
              e.target.value
            })
          }
        />

        <span style={{
            color:"#D4AF37"
          }}>VS</span>

        <input
          type="number"
          className="form-control"
          style={{
            width:"70px"
          }}
          onChange={(e)=>
            setScores({
              ...scores,
              [`semifinal-${game.match}-away`]:
              e.target.value
            })
          }
        />

        <strong
          style={{
            color:"#D4AF37"
          }}
        >
          {game.away}
        </strong>

      </div>

{
   isAdmin && (
      <button
        className="btn btn-sm"
        style={{
          background:"#D4AF37",
          color:"#000",
        }}
        onClick={() =>
          saveKnockoutMatch(
            game,
            "semifinal",
            game.match
          )
        }
      >
        Guardar
      </button>
   )
}

    </div>

  )
)}
   </div>

   

  </div>
      
      <div
  className="card shadow mt-4"
  style={{
    background:"#151515",
    border:
    "1px solid #D4AF37",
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
    🏆 Final
  </div>

  <div className="card-body">

  <div
    className="
    d-flex
    justify-content-center
    align-items-center
    gap-3"
  >

    <strong
      style={{
        color:"#D4AF37"
      }}
    >
      {finalMatch.home}
    </strong>

    <input
      type="number"
      className="form-control"
      style={{
        width:"70px"
      }}
      onChange={(e)=>
        setScores({
          ...scores,
          ["final-1-home"]:
          e.target.value
        })
      }
    />

    <span style={{
            color:"#D4AF37"
          }}>VS</span>

    <input
      type="number"
      className="form-control"
      style={{
        width:"70px"
      }}
      onChange={(e)=>
        setScores({
          ...scores,
          ["final-1-away"]:
          e.target.value
        })
      }
    />

    <strong
      style={{
        color:"#D4AF37"
      }}
    >
      {finalMatch.away}
    </strong>

  </div>

  <div className="text-center mt-3">

  {
   isAdmin && (
    <button
      className="btn"
      style={{
        background:"#D4AF37",
        color:"#000",
      }}
      onClick={() =>
        saveKnockoutMatch(
          finalMatch,
          "final",
          1
        )
      }
    >
      Guardar Final
    </button>
   )
}

  </div>

</div>

</div>

<div
  className="card shadow mt-4"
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
    🥉 Partido por el Tercer Lugar
  </div>

  <div className="card-body">

    <div
      className="
      d-flex
      justify-content-center
      align-items-center
      gap-3"
    >

      <strong
        style={{
          color:"#D4AF37"
        }}
      >
        {thirdPlaceMatch.home}
      </strong>

      <input
        type="number"
        className="form-control"
        style={{
          width:"70px"
        }}
        onChange={(e)=>
          setScores({
            ...scores,
            ["third_place-1-home"]:
            e.target.value
          })
        }
      />

      <span>VS</span>

      <input
        type="number"
        className="form-control"
        style={{
          width:"70px"
        }}
        onChange={(e)=>
          setScores({
            ...scores,
            ["third_place-1-away"]:
            e.target.value
          })
        }
      />

      <strong
        style={{
          color:"#D4AF37"
        }}
      >
        {thirdPlaceMatch.away}
      </strong>

    </div>

    <div className="text-center mt-3">

      
  {
   isAdmin && (
      <button
        className="btn"
        style={{
          background:"#D4AF37",
          color:"#000",
        }}
        onClick={() =>
          saveKnockoutMatch(
            thirdPlaceMatch,
            "third_place",
            1
          )
        }
      >
        Guardar Resultado
      </button>
   )
}

    </div>

  </div>

</div>

{finalWinner && (

  <div
    className="
    card
    shadow
    mt-4
    text-center"
    style={{
      background:"#151515",
      border:
      "3px solid #D4AF37",
    }}
  >

    <div
      className="card-body"
    >

      <h1>
        👑
      </h1>

      <h2
        style={{
          color:"#D4AF37"
        }}
      >
        CAMPEÓN FC26
      </h2>

      <h1
        style={{
          color:"#fff"
        }}
      >
        🥇 {finalWinner || "Pendiente"}
      </h1>

      <h2
        style={{
          color:"#fff"
        }}
      >
        🥈 {runnerUp || "Pendiente"}
      </h2>

      <h3
        style={{
          color:"#fff"
        }}
      >
         🥉 {thirdPlaceWinner || "Pendiente"}
      </h3>

    </div>

  </div>

)}


<hr className="my-5" />

<h2
  className="mb-4"
  style={{
    color:"#D4AF37"
  }}
>
  🏆 Bracket FIFA FC26
</h2>

<div className="bracket-container">

  {/* CUARTOS */}

  <div className="bracket-round">

    <div className="bracket-title">
      Cuartos
    </div>

    {quarterResults.map((match) => (

      <div
        key={match.id}
        className="bracket-match"
      >

        <div
          className={
            match.winner === match.homeTeam
              ? "bracket-team winner"
              : "bracket-team"
          }
        >
          {match.homeTeam}
        </div>

        <div
          className={
            match.winner === match.awayTeam
              ? "bracket-team winner"
              : "bracket-team"
          }
        >
          {match.awayTeam}
        </div>

      </div>

    ))}

  </div>

  {/* SEMIFINALES */}

  <div className="bracket-round">

    <div className="bracket-title">
      Semifinales
    </div>

    {semiResults.map((match) => (

      <div
        key={match.id}
        className="bracket-match"
      >

        <div
          className={
            match.winner === match.homeTeam
              ? "bracket-team winner"
              : "bracket-team"
          }
        >
          {match.homeTeam}
        </div>

        <div
          className={
            match.winner === match.awayTeam
              ? "bracket-team winner"
              : "bracket-team"
          }
        >
          {match.awayTeam}
        </div>

      </div>

    ))}

  </div>

  {/* FINAL */}

  <div className="bracket-round">

    <div className="bracket-title">
      Final
    </div>

    {finalResult ? (

      <div className="bracket-match">

        <div
          className={
            finalResult.winner === finalResult.homeTeam
              ? "bracket-team winner"
              : "bracket-team"
          }
        >
          {finalResult.homeTeam}
        </div>

        <div
          className={
            finalResult.winner === finalResult.awayTeam
              ? "bracket-team winner"
              : "bracket-team"
          }
        >
          {finalResult.awayTeam}
        </div>

      </div>

    ) : (

      <div className="bracket-match">
        Pendiente
      </div>

    )}

  </div>

  {/* CAMPEÓN */}

  <div className="bracket-round">

    <div className="bracket-title">
      Campeón
    </div>

    <div className="bracket-match">

      <h3
        className="text-center"
        style={{
          color:"#D4AF37"
        }}
      >
        👑
      </h3>

      <h4
        className="text-center"
        style={{
          color:"#FFF"
        }}
      >
        {finalResult?.winner || "Pendiente"}
      </h4>

    </div>

  </div>

</div>

</div>

   

    

    

    
  );
}

export default Knockout;