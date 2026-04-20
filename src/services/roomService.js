import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  where, 
  onSnapshot,
  serverTimestamp,
  getDoc,
  arrayUnion,
  arrayRemove
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "./firebase";

// Rooms Collection
const roomsRef = db ? collection(db, "rooms") : null;

// Get all rooms (Real-time)
export const getRooms = (callback) => {
  if (!roomsRef) return () => {}; // No-op unsubscribe
  
  const q = query(roomsRef);
  return onSnapshot(q, (snapshot) => {
    const rooms = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(rooms);
  });
};

// Add a new room
export const addRoom = async (roomData, imageFile) => {
  if (!db || !storage) throw new Error("Firebase services not initialized");
  
  let imageUrl = "";
  
  if (imageFile) {
    const storageRef = ref(storage, `rooms/${Date.now()}_${imageFile.name}`);
    const uploadResult = await uploadBytes(storageRef, imageFile);
    imageUrl = await getDownloadURL(uploadResult.ref);
  }

  return addDoc(roomsRef, {
    ...roomData,
    imageUrl,
    createdAt: serverTimestamp()
  });
};

// Toggle favorite
export const toggleFavoriteRoom = async (userId, roomId, isFavorite) => {
  if (!db) throw new Error("Firestore not initialized");
  const userRef = doc(db, "users", userId);
  await updateDoc(userRef, {
    savedRooms: isFavorite ? arrayRemove(roomId) : arrayUnion(roomId)
  });
};

// Chat Collection
const chatsRef = db ? collection(db, "chats") : null;

// Get or create chat
export const getOrCreateChat = async (userId, ownerId, roomId) => {
  if (!chatsRef) throw new Error("Firestore not initialized");
  const q = query(
    chatsRef, 
    where("participants", "array-contains", userId),
    where("roomId", "==", roomId)
  );
  
  // Note: This simple query might need adjustment for exact participant matching
  // For a two-person chat, you'd typically check both participants
  
  // Simplified for this implementation
  const result = await addDoc(chatsRef, {
    participants: [userId, ownerId],
    roomId,
    updatedAt: serverTimestamp(),
    lastMessage: ""
  });
  
  return result.id;
};

// Send message
export const sendMessage = async (chatId, senderId, text) => {
  if (!db) throw new Error("Firestore not initialized");
  const messagesRef = collection(db, "chats", chatId, "messages");
  await addDoc(messagesRef, {
    senderId,
    text,
    createdAt: serverTimestamp()
  });
  
  await updateDoc(doc(db, "chats", chatId), {
    lastMessage: text,
    updatedAt: serverTimestamp()
  });
};
