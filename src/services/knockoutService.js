import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";

import { db } from "./firebase";

const knockoutCollection =
  collection(
    db,
    "knockoutMatches"
  );

export const getKnockoutMatches =
  async () => {

    const snapshot =
      await getDocs(
        knockoutCollection
      );

    return snapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );
};

export const createKnockoutMatch =
  async (match) => {

    await addDoc(
      knockoutCollection,
      match
    );
};

export const updateKnockoutMatch =
  async (
    id,
    data
  ) => {

    await updateDoc(
      doc(
        db,
        "knockoutMatches",
        id
      ),
      data
    );
};