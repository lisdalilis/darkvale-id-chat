import avatarRara from "@/assets/avatar-rara.png";
import avatarDika from "@/assets/avatar-dika.png";
import avatarMaya from "@/assets/avatar-maya.png";
import avatarRizky from "@/assets/avatar-rizky.png";
import avatarIndah from "@/assets/avatar-indah.png";

export type ChatFilter = "Semua" | "Chat" | "Grup" | "Aktif";
export type NavTabId = "beranda" | "temukan" | "chat" | "notifikasi" | "profil";

export interface OnlineStatus {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
}

export interface ChatItem {
  id: string;
  name: string;
  avatar?: string;
  isGroup: boolean;
  verified?: boolean;
  online: boolean;
  lastMessage: string;
  time: string;
  unreadCount: number;
}

export const FILTER_CHIPS: readonly ChatFilter[] = ["Semua", "Chat", "Grup", "Aktif"];

export const ONLINE_STATUSES: readonly OnlineStatus[] = [
  { id: "rara", name: "Rara", avatar: avatarRara, online: true },
  { id: "dika", name: "Dika", avatar: avatarDika, online: true },
  { id: "maya", name: "Maya", avatar: avatarMaya, online: true },
  { id: "rizky", name: "Rizky", avatar: avatarRizky, online: true },
  { id: "indah", name: "Indah", avatar: avatarIndah, online: true },
];

export const CHAT_ITEMS: readonly ChatItem[] = [
  { id: "chat-rara", name: "Rara Ayu", avatar: avatarRara, isGroup: false, verified: true, online: true, lastMessage: "Oke, nanti aku kabarin ya 😊", time: "21.45", unreadCount: 2 },
  { id: "chat-dika", name: "Dika Santuy", avatar: avatarDika, isGroup: false, online: true, lastMessage: "Sip, mantap 👍", time: "21.30", unreadCount: 1 },
  { id: "chat-sahabat", name: "Sahabat Sejati", isGroup: true, online: false, lastMessage: "Ketemu besok ya?", time: "20.15", unreadCount: 0 },
  { id: "chat-maya", name: "Maya Fitri", avatar: avatarMaya, isGroup: false, online: true, lastMessage: "Terima kasih ya 🙏", time: "18.20", unreadCount: 0 },
  { id: "chat-rizky", name: "Rizky Gaming", avatar: avatarRizky, isGroup: false, online: true, lastMessage: "Gas malam ini?", time: "17.45", unreadCount: 0 },
  { id: "chat-indah", name: "Indah Permata", avatar: avatarIndah, isGroup: false, online: true, lastMessage: "Iya, siap 😊", time: "16.30", unreadCount: 0 },
];

export function filterChats(
  chats: readonly ChatItem[],
  activeFilter: ChatFilter,
  query: string,
): ChatItem[] {
  const normalized = query.trim().toLowerCase();
  return chats.filter((chat) => {
    if (activeFilter === "Chat" && chat.isGroup) return false;
    if (activeFilter === "Grup" && !chat.isGroup) return false;
    if (activeFilter === "Aktif" && !chat.online) return false;
    if (!normalized) return true;
    return (
      chat.name.toLowerCase().includes(normalized) ||
      chat.lastMessage.toLowerCase().includes(normalized)
    );
  });
}