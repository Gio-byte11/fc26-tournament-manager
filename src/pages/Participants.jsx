import { useEffect, useState } from "react";
import { FaPlus, FaTrash, FaEdit } from "react-icons/fa";

import {
  getParticipants,
  createParticipant,
  removeParticipant,
} from "../services/participantsService";

import useAdmin
from "../hooks/useAdmin";

function Participants() {

  const isAdmin =
          useAdmin();

  const [participants, setParticipants] = useState([]);
  const [name, setName] = useState("");

  const loadParticipants = async () => {
    const data = await getParticipants();
    setParticipants(data);
  };

  useEffect(() => {
    loadParticipants();
  }, []);

  const addParticipant = async () => {
    if (!name.trim()) return;

    if (
      participants.some(
        (participant) =>
          participant.name.toLowerCase() ===
          name.toLowerCase()
      )
    ) {
      alert("Ese participante ya existe.");
      return;
    }

    if (participants.length >= 16) {
      alert("Ya se alcanzó el máximo de 16 participantes.");
      return;
    }

    await createParticipant({
      name,
    });

    await loadParticipants();

    setName("");
  };

  const deleteParticipant = async (id) => {
    await removeParticipant(id);
    await loadParticipants();
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2
          style={{
            color: "#D4AF37",
          }}
        >
          👥 Participantes
        </h2>

        <div className="mb-3">
          <span
            className="badge"
            style={{
              background: "#D4AF37",
              color: "#000",
              fontSize: "1rem",
            }}
          >
            {participants.length}/16 Participantes
          </span>
        </div>
      {
       isAdmin && (
        <button
          className="btn"
          style={{
            background: "#D4AF37",
            color: "#000",
          }}
          data-bs-toggle="modal"
          data-bs-target="#participantModal"
        >
          <FaPlus /> Agregar
        </button>
       )
      }

      </div>

      <div
        className="card"
        style={{
          background: "#151515",
          border: "1px solid #D4AF37",
        }}
      >
        <div className="card-body">
          <table className="table table-dark table-hover">
            <thead>
              <tr>
                <th>#</th>
                <th>Nombre</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {participants.length === 0 && (
                <tr>
                  <td
                    colSpan="3"
                    className="text-center"
                  >
                    No hay participantes registrados
                  </td>
                </tr>
              )}

              {participants.map(
                (participant, index) => (
                  <tr
                    key={participant.id}
                  >
                    <td>{index + 1}</td>

                    <td>
                      {participant.name}
                    </td>

                    <td>

                      {
                        isAdmin && (
                          <button
                            className="btn btn-warning btn-sm me-2"
                          >
                            <FaEdit />
                          </button>
                        )
                      }

                      {
                        isAdmin && (
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() =>
                                deleteParticipant(
                                  participant.id
                                )
                              }
                            >
                              <FaTrash />
                            </button>
                        )
                      }
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>

      {participants.length === 16 && (
        <div className="alert alert-success mt-3">
          ✅ Lista completa. Ya puedes realizar el sorteo.
        </div>
      )}

      <div
        className="modal fade"
        id="participantModal"
        tabIndex="-1"
      >
        <div className="modal-dialog">
          <div
            className="modal-content"
            style={{
              background: "#151515",
              color: "white",
            }}
          >
            <div className="modal-header">
              <h5>
                Nuevo Participante
              </h5>

              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
              />
            </div>

            <div className="modal-body">
              <input
                type="text"
                className="form-control"
                placeholder="Nombre del participante"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
              />
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancelar
              </button>

              <button
                className="btn"
                style={{
                  background: "#D4AF37",
                  color: "#000",
                }}
                onClick={
                  addParticipant
                }
                data-bs-dismiss="modal"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Participants;