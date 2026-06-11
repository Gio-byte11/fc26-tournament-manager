import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "./firebase";

const participantsCollection =
  collection(db, "participants");

export const getParticipants =
  async () => {

    const snapshot =
      await getDocs(
        participantsCollection
      );

    return snapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );
};

export const createParticipant =
  async (participant) => {

    await addDoc(
      participantsCollection,
      participant
    );
};

export const removeParticipant =
  async (id) => {

    await deleteDoc(
      doc(
        db,
        "participants",
        id
      )
    );
};