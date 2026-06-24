import { useEffect, useState } from "react";


import {
  getParticipants,
} from "../services/participantsService";

import {
  getDraws,
  createDraw,
  removeDraw,
} from "../services/drawService";

import { pots } from "../data/pots";

import useAdmin
from "../hooks/useAdmin";


function Draw() {

 const isAdmin =
         useAdmin();

  const [participants, setParticipants] =
    useState([]);

  const [draws, setDraws] =
    useState([]);

  const [selectedParticipant,
    setSelectedParticipant] =
    useState("");

  const [selectedTeam,
    setSelectedTeam] =
    useState("");

  const [selectedGroup,
    setSelectedGroup] =
    useState("A");

  

 const loadParticipants =
  async () => {

    const data =
      await getParticipants();

    setParticipants(data);
};

const loadDraws =
  async () => {

    const data =
      await getDraws();

    setDraws(data);
};

  const assignTeam =
  async () => {

    if (
      !selectedParticipant ||
      !selectedTeam
    ) {
      alert(
        "Selecciona participante y selección"
      );
      return;
    }

    const participantExists =
      draws.some(
        (d) =>
          d.participantId ===
          selectedParticipant
      );

    if (participantExists) {
      alert(
        "Ese participante ya tiene equipo"
      );
      return;
    }

    const teamExists =
      draws.some(
        (d) =>
          d.team ===
          selectedTeam
      );

    if (teamExists) {
      alert(
        "Ese equipo ya fue asignado"
      );
      return;
    }

    const participant =
      participants.find(
        (p) =>
          p.id ===
          selectedParticipant
      );

    await createDraw({
      participantId:
        participant.id,

      participantName:
        participant.name,

      team: selectedTeam,

      group:
        selectedGroup,
    });

    await loadDraws();

    setSelectedParticipant("");
    setSelectedTeam("");
  };

  

  useEffect(() => {

    loadParticipants();
    loadDraws();

  }, []);



  return (
  <div>

    <h2
      style={{
        color:"#D4AF37"
      }}
    >
      🎱 Sorteo
    </h2>

    <div className="row mt-4">

      <div className="col-md-4">

        <select
          className="form-select"
          value={selectedParticipant}
          onChange={(e) =>
            setSelectedParticipant(
              e.target.value
            )
          }
        >
          <option value="">
            Participante
          </option>

          {participants.map(
            (participant) => (
              <option
                key={participant.id}
                value={participant.id}
              >
                {participant.name}
              </option>
            )
          )}

        </select>

      </div>

      <div className="col-md-4">

        <select
          className="form-select"
          value={selectedTeam}
          onChange={(e) =>
            setSelectedTeam(
              e.target.value
            )
          }
        >
          <option value="">
            Selección
          </option>

          {pots
            .flatMap(
              (pot) => pot.teams
            )
            .map((team) => (

              <option
                key={team}
                value={team}
              >
                {team}
              </option>

            ))}

        </select>

      </div>

      <div className="col-md-2">

        <select
          className="form-select"
          value={selectedGroup}
          onChange={(e) =>
            setSelectedGroup(
              e.target.value
            )
          }
        >
          <option>A</option>
          <option>B</option>
          <option>C</option>
          <option>D</option>
        </select>

      </div>

      <div className="col-md-2">

      {
        isAdmin && (
          <button
            className="btn w-100"
            style={{
              background:"#D4AF37",
              color:"#000",
            }}
            onClick={assignTeam}
          >
            Asignar
          </button>
        )
      }

      </div>

    </div>

  </div>
);
}

export default Draw;

