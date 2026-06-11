import { useEffect, useState } from "react";

import { getDraws } from "../services/drawService";
import { getMatches } from "../services/matchesService";

function Standings() {

  const [draws, setDraws] = useState([]);
  const [matches, setMatches] = useState([]);

  useEffect(() => {

    loadData();

  }, []);

  const loadData = async () => {

    const drawsData =
      await getDraws();

    const matchesData =
      await getMatches();

    setDraws(drawsData);
    setMatches(matchesData);
  };

  const calculateGroupTable = (
    group
  ) => {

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

  const groups = [
    "A",
    "B",
    "C",
    "D",
  ];

  return (
    <div>

      <h2
        className="mb-4"
        style={{
          color:"#D4AF37",
        }}
      >
        📊 Posiciones
      </h2>

      <div className="row">

        {groups.map(
          (group) => (

            <div
              className="col-lg-6 mb-4"
              key={group}
            >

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
                  Grupo {group}
                </div>

                <div
                  className="card-body"
                >

                  <table
                    className=
                    "table table-dark table-sm"
                  >

                    <thead>

                      <tr>

                        <th>
                          Equipo
                        </th>

                        <th>
                          PJ
                        </th>

                        <th>
                          PG
                        </th>

                        <th>
                          PE
                        </th>

                        <th>
                          PP
                        </th>

                        <th>
                          GF
                        </th>

                        <th>
                          GC
                        </th>

                        <th>
                          DG
                        </th>

                        <th>
                          PTS
                        </th>

                      </tr>

                    </thead>

                    <tbody>

                      {calculateGroupTable(
                        group
                      ).map(
                        (
                          team,
                          index
                        ) => (

                          <tr
                            key={
                              team.team
                            }
                          >

                            <td>

                              {index <
                              2 && (
                                <span>
                                  🟢
                                </span>
                              )}

                              {" "}

                              {
                                team.team
                              }

                            </td>

                            <td>
                              {team.PJ}
                            </td>

                            <td>
                              {team.PG}
                            </td>

                            <td>
                              {team.PE}
                            </td>

                            <td>
                              {team.PP}
                            </td>

                            <td>
                              {team.GF}
                            </td>

                            <td>
                              {team.GC}
                            </td>

                            <td>
                              {team.DG}
                            </td>

                            <td>
                              <strong>
                                {
                                  team.PTS
                                }
                              </strong>
                            </td>

                          </tr>

                        )
                      )}

                    </tbody>

                  </table>

                </div>

              </div>

            </div>

          )
        )}

      </div>

    </div>
  );
}

export default Standings;