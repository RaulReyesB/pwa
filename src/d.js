import { openDB } from "idb";

export async function getDB() {
  return openDB("librosDB", 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains("libros")) {
        db.createObjectStore("libros", { keyPath: "isbn" });
      }
    },
  });
}
