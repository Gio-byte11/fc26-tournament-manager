import { useEffect, useState } from "react";

import { getDraws } from "../services/drawService";

function Groups() {

  const [draws, setDraws] = useState([]);

  const loadDraws = async () => {

    const data = await getDraws();

    setDraws(data);
  };

  useEffect(() => {

    loadDraws();

  }, []);

  const groups = {
    A: draws.filter(
      (draw) => draw.group === "A"
    ),

    B: draws.filter(
      (draw) => draw.group === "B"
    ),

    C: draws.filter(
      (draw) => draw.group === "C"
    ),

    D: draws.filter(
      (draw) => draw.group === "D"
    ),
  };

  return (
    <div>

      <h2
        className="mb-4"
        style={{
          color: "#D4AF37",
        }}
      >
        🌎 Grupos FC26
      </h2>

      <div className="row">

        {Object.entries(groups).map(
          ([groupName, teams]) => (

            <div
              key={groupName}
              className="col-md-6 mb-4"
            >

              <div
                className="card shadow"
                style={{
                  background: "#151515",
                  border:
                    "1px solid #D4AF37",
                }}
              >

                <div
                  className="card-header"
                  style={{
                    background:
                      "#D4AF37",
                    color: "#000",
                    fontWeight: "bold",
                  }}
                >
                  Grupo {groupName}
                </div>

                <div className="card-body">

                  {teams.length === 0 ? (

                    <p
                      className="text-secondary"
                    >
                      Sin equipos
                    </p>

                  ) : (

                    <table className="table table-dark">

                      <thead>
                        <tr>
                          <th>
                            Selección
                          </th>

                          <th>
                            Participante
                          </th>
                        </tr>
                      </thead>

                      <tbody>

                        {teams.map(
                          (team) => (

                            <tr
                              key={team.id}
                            >
                              <td>
                                {team.team}
                              </td>

                              <td>
                                {
                                  team.participantName
                                }
                              </td>
                            </tr>

                          )
                        )}

                      </tbody>

                    </table>

                  )}

                </div>

              </div>

            </div>

          )
        )}

      </div>

    </div>
  );
}

export default Groups;