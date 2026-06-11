import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "./firebase";

const matchesCollection =
  collection(db, "matches");

export const getMatches =
  async () => {

    const snapshot =
      await getDocs(matchesCollection);

    return snapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );
};

export const createMatch =
  async (match) => {

    await addDoc(
      matchesCollection,
      match
    );
};

export const removeMatch =
  async (id) => {

    await deleteDoc(
      doc(
        db,
        "matches",
        id
      )
    );
};