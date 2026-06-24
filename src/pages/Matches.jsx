import { useEffect, useState } from "react";

import { getDraws } from "../services/drawService";

import {
  getMatches,
  createMatch,
  removeMatch,
} from "../services/matchesService";

import useAdmin
from "../hooks/useAdmin";

function Matches() {

  const isAdmin =
          useAdmin();

  const [draws, setDraws] = useState([]);
  const [matches, setMatches] = useState([]);

  const [group, setGroup] = useState("A");

  const [homeTeam, setHomeTeam] = useState("");
  const [awayTeam, setAwayTeam] = useState("");

  const [homeGoals, setHomeGoals] = useState(0);
  const [awayGoals, setAwayGoals] = useState(0);

  const loadDraws = async () => {
    const data = await getDraws();
    setDraws(data);
  };

  const loadMatches = async () => {
    const data = await getMatches();
    setMatches(data);
  };

  useEffect(() => {
    loadDraws();
    loadMatches();
  }, []);

  const teams = draws.filter(
    (draw) => draw.group === group
  );

  const saveMatch = async () => {
    if (!homeTeam || !awayTeam) {
      alert("Selecciona ambos equipos");
      return;
    }

    if (homeTeam === awayTeam) {
      alert(
        "Un equipo no puede jugar contra sí mismo"
      );
      return;
    }

    const matchExists = matches.some(
      (match) =>
        (match.homeTeam === homeTeam &&
          match.awayTeam === awayTeam) ||
        (match.homeTeam === awayTeam &&
          match.awayTeam === homeTeam)
    );

    if (matchExists) {
      alert(
        "Ese partido ya fue registrado"
      );
      return;
    }

    await createMatch({
      group,
      homeTeam,
      awayTeam,
      homeGoals: Number(homeGoals),
      awayGoals: Number(awayGoals),
    });

    await loadMatches();

    setHomeTeam("");
    setAwayTeam("");
    setHomeGoals(0);
    setAwayGoals(0);
  };

  return (
    <div>
      <h2
        className="mb-4"
        style={{
          color: "#D4AF37",
        }}
      >
        ⚽ Resultados
      </h2>

      <div
        className="card shadow mb-4"
        style={{
          background: "#151515",
          border: "1px solid #D4AF37",
        }}
      >
        <div className="card-body">
          <h5
            className="mb-3"
            style={{
              color: "#D4AF37",
            }}
          >
            Registrar Resultado
          </h5>

          <div className="row g-2">
            <div className="col-md-2">
              <select
                className="form-select"
                value={group}
                onChange={(e) =>
                  setGroup(
                    e.target.value
                  )
                }
              >
                <option value="A">
                  Grupo A
                </option>

                <option value="B">
                  Grupo B
                </option>

                <option value="C">
                  Grupo C
                </option>

                <option value="D">
                  Grupo D
                </option>
              </select>
            </div>

            <div className="col-md-3">
              <select
                className="form-select"
                value={homeTeam}
                onChange={(e) =>
                  setHomeTeam(
                    e.target.value
                  )
                }
              >
                <option value="">
                  Local
                </option>

                {teams.map((team) => (
                  <option
                    key={team.id}
                    value={team.team}
                  >
                    {team.team}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-1">
              <input
                type="number"
                min="0"
                className="form-control"
                value={homeGoals}
                onChange={(e) =>
                  setHomeGoals(
                    e.target.value
                  )
                }
              />
            </div>

            <div
              className="col-md-1 d-flex align-items-center justify-content-center"
              style={{
                color: "#D4AF37",
                fontWeight: "bold",
              }}
            >
              VS
            </div>

            <div className="col-md-1">
              <input
                type="number"
                min="0"
                className="form-control"
                value={awayGoals}
                onChange={(e) =>
                  setAwayGoals(
                    e.target.value
                  )
                }
              />
            </div>

            <div className="col-md-3">
              <select
                className="form-select"
                value={awayTeam}
                onChange={(e) =>
                  setAwayTeam(
                    e.target.value
                  )
                }
              >
                <option value="">
                  Visitante
                </option>

                {teams.map((team) => (
                  <option
                    key={team.id}
                    value={team.team}
                  >
                    {team.team}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-1">
          {
            isAdmin && (
              <button
                className="btn w-100"
                style={{
                  background:
                    "#D4AF37",
                  color: "#000",
                  fontWeight: "bold",
                }}
                onClick={saveMatch}
              >
                +
              </button>
            )
          }
            </div>
          </div>
        </div>
      </div>

      <div
        className="card shadow"
        style={{
          background: "#151515",
          border: "1px solid #D4AF37",
        }}
      >
        <div className="card-body">
          <h5
            className="mb-3"
            style={{
              color: "#D4AF37",
            }}
          >
            Resultados Registrados
          </h5>

          <table className="table table-dark table-hover">
            <thead>
              <tr>
                <th>Grupo</th>
                <th>Partido</th>
                <th>Resultado</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {matches.length === 0 && (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center"
                  >
                    No hay resultados
                    registrados
                  </td>
                </tr>
              )}

              {matches.map((match) => (
                <tr key={match.id}>
                  <td>
                    Grupo {match.group}
                  </td>

                  <td>
                    {match.homeTeam}
                    {" vs "}
                    {match.awayTeam}
                  </td>

                  <td>
                    {match.homeGoals}
                    {" - "}
                    {match.awayGoals}
                  </td>

                  <td>

                  {
                    isAdmin && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={async () => {
                          await removeMatch(
                            match.id
                          );

                          await loadMatches();
                        }}
                      >
                        Eliminar
                      </button>
                    )
                  }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Matches;