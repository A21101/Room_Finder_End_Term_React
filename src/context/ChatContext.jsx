import React, { createContext, useContext, useState, useEffect } from "react";
import { collection, query, where, orderBy, onSnapshot } from "firebase/firestore";
import ChatWindow from "../components/ChatWindow";
import { useAuth } from "./AuthContext";
import { db } from "../services/firebase";

const ChatContext = createContext();

export const useChat = () => useContext(ChatContext);

const isIndexRequiredError = (err) => {
  const message = String(err?.message || "");
  return (
    message.includes("requires an index") ||
    message.includes("create_composite=") ||
    err?.code === "failed-precondition"
  );
};

export const ChatProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [activeChat, setActiveChat] = useState(null); // { id, name }
  const [chats, setChats] = useState([]);
  const [indexErrorSeen, setIndexErrorSeen] = useState(false);

  useEffect(() => {
    if (!currentUser || !db) {
      setChats([]);
      return;
    }

    try {
      const q = query(
        collection(db, "chats"),
        where("participants", "array-contains", currentUser.uid),
        orderBy("updatedAt", "desc")
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const chatData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setChats(chatData);
      }, (error) => {
        if (isIndexRequiredError(error)) {
          if (!indexErrorSeen) {
            setIndexErrorSeen(true);
            console.error(
              "Chat fetch error: Firestore index required. " +
                "Create the composite index shown in the console link, or deploy firestore.indexes.json."
            );
          }
          return;
        }
        console.error("Chat fetch error:", error);
      });

      return () => unsubscribe();
    } catch (err) {
      console.error("Firestore query failed:", err);
    }
  }, [currentUser]);

  const openChat = (chatData) => {
    setActiveChat(chatData);
  };

  const closeChat = () => {
    setActiveChat(null);
  };

  return (
    <ChatContext.Provider value={{ openChat, closeChat, chats }}>
      {children}
      {activeChat && (
        <ChatWindow 
          chatId={activeChat.id} 
          ownerName={activeChat.name} 
          onClose={closeChat} 
        />
      )}
    </ChatContext.Provider>
  );
};
