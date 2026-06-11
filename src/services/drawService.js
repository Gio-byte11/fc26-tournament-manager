import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "./firebase";

const drawCollection =
  collection(db, "draw");

export const getDraws =
  async () => {

    const snapshot =
      await getDocs(drawCollection);

    return snapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );
};

export const createDraw =
  async (data) => {

    await addDoc(
      drawCollection,
      data
    );
};

export const removeDraw =
  async (id) => {

    await deleteDoc(
      doc(db, "draw", id)
    );
};