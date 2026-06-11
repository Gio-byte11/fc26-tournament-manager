import {
  collection,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db }
  from "./firebase";

const collections = [

  "participants",
  "draws",
  "matches",
  "knockout",

];

export const resetTournament =
  async () => {

    for (
      const name
      of collections
    ) {

      const snapshot =
        await getDocs(
          collection(
            db,
            name
          )
        );

      const promises =
        snapshot.docs.map(
          (d) =>
            deleteDoc(
              doc(
                db,
                name,
                d.id
              )
            )
        );

      await Promise.all(
        promises
      );
    }
};