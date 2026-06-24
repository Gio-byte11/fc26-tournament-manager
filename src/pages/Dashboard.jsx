import { useEffect, useState } from "react";

import {
  resetTournament,
} from "../services/adminService";

import { getParticipants }
from "../services/participantsService";

import { getDraws }
from "../services/drawService";

import { getMatches }
from "../services/matchesService";

import {
  getKnockoutMatches,
}
from "../services/knockoutService";

import useAdmin
from "../hooks/useAdmin";


function Dashboard() {

  const isAdmin =
           useAdmin();

  const [participants,
    setParticipants] =
    useState([]);

  const [draws,
    setDraws] =
    useState([]);

  const [matches,
    setMatches] =
    useState([]);

  const [knockoutMatches,
    setKnockoutMatches] =
    useState([]);

  useEffect(() => {

    loadData();

  }, []);

  const loadData =
    async () => {

      const participantsData =
        await getParticipants();

      const drawsData =
        await getDraws();

      const matchesData =
        await getMatches();

      const knockoutData =
        await getKnockoutMatches();

      setParticipants(
        participantsData
      );

      setDraws(
        drawsData
      );

      setMatches(
        matchesData
      );

      setKnockoutMatches(
        knockoutData
      );

    };

  const champion =
    knockoutMatches.find(
      (match) =>
        match.stage ===
        "final"
    )?.winner;

    const handleReset =
  async () => {

    const ok =
      window.confirm(
        "¿Eliminar todo el torneo?"
      );

    if (!ok) return;

    await resetTournament();

    alert(
      "Torneo reiniciado"
    );

};

  return (

    <div className="container-fluid p-4">

      <h1
        className="mb-4"
        style={{
          color:"#D4AF37"
        }}
      >
        🏆 Copa de Selecciones FC26
      </h1>

      <div className="row g-4">

        {/* Participantes */}

        <div className="col-md-3">

          <div
            className="card shadow"
            style={{
              background:"#151515",
              color:"white",
              border:
              "1px solid #D4AF37",
            }}
          >

            <div className="card-body text-center">

              <h5
                style={{
                  color:"#D4AF37"
                }}
              >
                Participantes
              </h5>

              <h2>
                {
                  participants.length
                } / 16
              </h2>

            </div>

          </div>

        </div>

        {/* Sorteo */}

        <div className="col-md-3">

          <div
            className="card shadow"
            style={{
              background:"#151515",
              color:"white",
              border:
              "1px solid #D4AF37",
            }}
          >

            <div className="card-body text-center">

              <h5
                style={{
                  color:"#D4AF37"
                }}
              >
                Selecciones
              </h5>

              <h2>
                {
                  draws.length
                } / 16
              </h2>

            </div>

          </div>

        </div>

        {/* Partidos */}

        <div className="col-md-3">

          <div
            className="card shadow"
            style={{
              background:"#151515",
              color:"white",
              border:
              "1px solid #D4AF37",
            }}
          >

            <div className="card-body text-center">

              <h5
                style={{
                  color:"#D4AF37"
                }}
              >
                Partidos
              </h5>

              <h2>
                {
                  matches.length
                }
              </h2>

            </div>

          </div>

        </div>

        {/* Campeón */}

        <div className="col-md-3">

          <div
            className="card shadow"
            style={{
              background:"#151515",
              color:"white",
              border:
              "1px solid #D4AF37",
            }}
          >

            <div className="card-body text-center">

              <h5
                style={{
                  color:"#D4AF37"
                }}
              >
                Campeón
              </h5>

              <h6>

                {
                  champion ||
                  "Pendiente"
                }

              </h6>

            </div>

          </div>

        </div>

  {
    isAdmin && (
      <button
                className="
                btn
                btn-danger"
                onClick={handleReset}
              >
                🗑 Reiniciar FC26
      </button>  
    )
}   
      </div>

    </div>

  );

}

export default Dashboard;