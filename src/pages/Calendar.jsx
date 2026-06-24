import { useEffect, useState } from "react";

import {
  getCalendar,
  createMatch,
} from "../services/calendarService";

import {
  getDraws,
} from "../services/drawService";

 import {
  collection
} from "firebase/firestore";

import useAdmin
from "../hooks/useAdmin";

function Calendar() {

    const isAdmin =
        useAdmin();

    const [calendar,
        setCalendar] =
        useState([]);

    const [draws,
        setDraws] =
        useState([]);

  useEffect(() => {

    loadCalendar();

  }, []);

  const loadCalendar =
  async () => {

    const calendarData =
      await getCalendar();

    const drawsData =
      await getDraws();

    setCalendar(
      calendarData
    );

    setDraws(
      drawsData
    );

  };

  const generateCalendar =
  async () => {

    const round1 = [];

    const round2 = [];

    const round3 = [];

    if (calendar.length > 0) {

  alert(
    "El calendario ya fue generado."
  );

  return;

}

    if (
      draws.length === 0
    ) {

      alert(
        "Primero realiza el sorteo."
      );

      return;

    }

    const groups =
      ["A","B","C","D"];

    let currentHour = 13;
    let currentMinute = 0;

    let scheduleIndex = 0;

    const getNextSlot =
    (fieldIndex) => {

        const slot = {

        time:
            `${String(
            currentHour
            ).padStart(
            2,
            "0"
            )}:${String(
            currentMinute
            ).padStart(
            2,
            "0"
            )}`,

        field:
            fieldIndex === 0
            ? "PlayStation"
            : "Xbox",

        };

        if (
        fieldIndex === 1
        ) {

        currentMinute += 20;

        if (
            currentMinute >= 60
        ) {

            currentHour++;

            currentMinute -= 60;

        }

        }

        return slot;

    };

    for (const group of groups) {

        const teams =
            draws.filter(
            d =>
                d.group === group
            );

        if (
            teams.length < 4
        ) continue;

        round1.push({

            group,

            home:
            teams[0].team,

            away:
            teams[1].team,

        });

        round1.push({

            group,

            home:
            teams[2].team,

            away:
            teams[3].team,

        });

        round2.push({

            group,

            home:
            teams[0].team,

            away:
            teams[2].team,

        });

        round2.push({

            group,

            home:
            teams[1].team,

            away:
            teams[3].team,

        });

        round3.push({

            group,

            home:
            teams[0].team,

            away:
            teams[3].team,

        });

        round3.push({

            group,

            home:
            teams[1].team,

            away:
            teams[2].team,

        });

    }

    const allRounds = [

        {
            round:1,
            matches:round1,
        },

        {
            round:2,
            matches:round2,
        },

        {
            round:3,
            matches:round3,
        },

    ];

    for (
        const roundData
        of allRounds
        ) {

        for (
            const match
            of roundData.matches
        ) {

            const slot =
            getNextSlot(
                scheduleIndex % 2
            );

    await createMatch({

      group:
        match.group,

      round:
        roundData.round,

      homeTeam:
        match.home,

      awayTeam:
        match.away,

      time:
        slot.time,

      field:
        slot.field,

    });

    scheduleIndex++;

  }

}

    await loadCalendar();

    alert(
      "Calendario generado."
    );

  };

const resetCalendar = async () => {

  const confirmReset =
    window.confirm(
      "¿Seguro que deseas reiniciar el calendario?"
    );

  if (!confirmReset) return;

  const { getDocs, deleteDoc, doc } =
    await import("firebase/firestore");

  const { db } =
    await import("../services/firebase");

  const snapshot =
    await getDocs(
      collection(db, "calendar")
    );

  for (const document of snapshot.docs) {
    await deleteDoc(
      doc(db, "calendar", document.id)
    );
  }

  await loadCalendar();

  alert("Calendario reiniciado");
};

const groupedByTime =
  calendar.reduce(
    (acc, match) => {

      if (
        !acc[match.time]
      ) {

        acc[
          match.time
        ] = [];

      }

      acc[
        match.time
      ].push(match);

      return acc;

    },
    {}
  );

  const groupedByRound =
  calendar.reduce(
    (acc, match) => {

      if (
        !acc[match.round]
      ) {

        acc[
          match.round
        ] = [];

      }

      acc[
        match.round
      ].push(match);

      return acc;

    },
    {}
  );

  return (

    <div>

      <h2
        className="mb-4"
        style={{
          color:"#D4AF37"
        }}
      >
        📅 Calendario Oficial
      </h2>

        <div
  className="card mb-4"
  style={{
    background:"#151515",
    border:"1px solid #D4AF37",
  }}
>

  <div
    className="card-body"
  >

    <h3
      style={{
        color:"#D4AF37",
        marginBottom:"15px",
      }}
    >
      🏆 FC26 Tournament Manager
    </h3>

    <div
      style={{
        color:"#FFF",
        lineHeight:"1.8",
      }}
    >
      <div>
        📅 Calendario Oficial
      </div>

      <div>
        🎲 Sorteo:
        {" "}
        11:00 AM
      </div>

      <div>
        ⚽ Inicio de Partidos:
        {" "}
        13:00 PM
      </div>

      <div>
        🎮 Campos:
      </div>

      <div
        style={{
          marginLeft:"20px",
        }}
      >
        PlayStation
      </div>

      <div
        style={{
          marginLeft:"20px",
        }}
      >
        Xbox
      </div>

    </div>

  </div>

</div>

        <div
  className="row mb-4"
>

  <div
    className="col-md-4"
  >

    <div
      className="card"
      style={{
        background:"#151515",
        border:"1px solid #D4AF37",
      }}
    >

      <div
        className="card-body text-center"
      >

        <h5
          style={{
            color:"#D4AF37",
          }}
        >
          ⚽ Partidos
        </h5>

        <h2
          style={{
            color:"#FFF",
          }}
        >
          {calendar.length}
        </h2>

      </div>

    </div>

  </div>

  <div
    className="col-md-4"
  >

    <div
      className="card"
      style={{
        background:"#151515",
        border:"1px solid #D4AF37",
      }}
    >

      <div
        className="card-body text-center"
      >

        <h5
          style={{
            color:"#D4AF37",
          }}
        >
          🎮 Campos
        </h5>

        <h2
          style={{
            color:"#FFF",
          }}
        >
          2
        </h2>

      </div>

    </div>

  </div>

  <div
    className="col-md-4"
  >

    <div
      className="card"
      style={{
        background:"#151515",
        border:"1px solid #D4AF37",
      }}
    >

      <div
        className="card-body text-center"
      >

        <h5
          style={{
            color:"#D4AF37",
          }}
        >
          🏆 Jornadas
        </h5>

        <h2
          style={{
            color:"#FFF",
          }}
        >
          3
        </h2>

      </div>

    </div>

  </div>

</div>

    {
  isAdmin && (

    <button
      className="btn mb-4"
      style={{
        background:
          calendar.length > 0
          ? "#666"
          : "#D4AF37",

        color:"#000",
      }}
      disabled={
        calendar.length > 0
      }
      onClick={
        generateCalendar
      }
    >
      Generar Calendario
    </button>

  )
}

    {
  isAdmin && (

    <button
      className="btn mb-4"
      style={{
        background:"#ff4d4d",
        color:"#fff",
        marginLeft:"10px"
      }}
      onClick={resetCalendar}
    >
      Reiniciar Calendario
    </button>

  )
}

      <div
  className="card"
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
    Cronograma Oficial
  </div>

  <div className="card-body">

    {
      calendar.length === 0
      ? (

        <p
          style={{
            color:"#FFF",
          }}
        >
          No hay partidos programados.
        </p>

      )
      : (

       Object.entries(groupedByRound)

  .sort(
    ([roundA], [roundB]) =>
      Number(roundA) -
      Number(roundB)
  )

  .map(
    ([round, matches]) => (

      <div
        key={round}
        className="mb-5"
      >

        <h4
          style={{
            color:"#D4AF37",
            borderBottom:
              "2px solid #D4AF37",
            paddingBottom:"10px",
            marginBottom:"20px",
          }}
        >
          🏆 Jornada {round}
        </h4>

        {

          Object.entries(

            matches.reduce(
              (
                acc,
                match
              ) => {

                if (
                  !acc[
                    match.time
                  ]
                ) {

                  acc[
                    match.time
                  ] = [];

                }

                acc[
                  match.time
                ].push(
                  match
                );

                return acc;

              },
              {}
            )

          )

          .sort(
            ([timeA], [timeB]) =>
              timeA.localeCompare(
                timeB
              )
          )

          .map(
            (
              [time,
              timeMatches]
            ) => (

              <div
                key={time}
                className="mb-4"
              >

                <h5
                  style={{
                    color:"#FFF",
                    marginBottom:
                    "15px",
                  }}
                >
                  🕐 {time}
                </h5>

                {

                  timeMatches.map(
                    (match) => (

                      <div
                        key={
                          match.id
                        }
                        className="
                        d-flex
                        justify-content-between
                        align-items-center
                        py-2
                        border-bottom"
                      >

                        <div
                          style={{
                            color:"#D4AF37",
                            minWidth:
                            "140px",
                          }}
                        >
                          🎮 {match.field}
                        </div>

                        <div
                          style={{
                            color:"#AAA",
                            minWidth:
                            "80px",
                          }}
                        >
                          Grupo {
                            match.group
                          }
                        </div>

                        <div
                          style={{
                            color:"#FFF",
                            flex:1,
                            textAlign:
                            "center",
                          }}
                        >

                          <strong>
                            {
                              match.homeTeam
                            }
                          </strong>

                          {" vs "}

                          <strong>
                            {
                              match.awayTeam
                            }
                          </strong>

                        </div>

                      </div>

                    )
                  )

                }

              </div>

            )
          )

        }

      </div>

    )
  )



      )
    }

  </div>

</div>

    </div>

  );

}

export default Calendar;