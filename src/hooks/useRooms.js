import { useState, useEffect } from "react";
import { getRooms } from "../services/roomService";
import { roomsData } from "../data/rooms";

export const useRooms = () => {
  const [rooms, setRooms] = useState(roomsData || []); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("Initial local rooms count:", roomsData?.length);
    
    try {
      const unsubscribe = getRooms((firestoreData) => {
        // If firestore is empty, just use local data
        if (!firestoreData || firestoreData.length === 0) {
          setRooms(roomsData);
        } else {
          // Merge: Firestore rooms first, then local rooms that aren't duplicates
          const firestoreTitles = new Set(firestoreData.map(r => r.title.toLowerCase()));
          const extraLocal = roomsData.filter(lr => !firestoreTitles.has(lr.title.toLowerCase()));
          setRooms([...firestoreData, ...extraLocal]);
        }
        setLoading(false);
      });
      
      // Safety timeout or immediate check for no-op
      if (unsubscribe && unsubscribe.toString().includes("() => {}")) {
        setLoading(false);
      } else {
        // Even if connected, if it takes too long, just stop loading and show local
        const timer = setTimeout(() => setLoading(false), 3000);
        return () => {
          clearTimeout(timer);
          unsubscribe && unsubscribe();
        };
      }
      
      return () => unsubscribe && unsubscribe();
    } catch (err) {
      console.error("Firebase fetch error:", err);
      setLoading(false);
      setError(err);
    }
  }, []);

  return { rooms, loading, error };
};
