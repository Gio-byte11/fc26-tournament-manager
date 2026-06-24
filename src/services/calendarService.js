import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
} from "firebase/firestore";

import { db }
  from "../services/firebase";

const calendarRef =
  collection(
    db,
    "calendar"
  );

export const getCalendar =
  async () => {

    const snapshot =
      await getDocs(
        calendarRef
      );

    return snapshot.docs.map(
      doc => ({
        id: doc.id,
        ...doc.data(),
      })
    );

  };

export const createMatch =
  async (match) => {

    await addDoc(
      calendarRef,
      match
    );

  };