import { useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import {
  CHAT_ITEMS,
  ONLINE_STATUSES,
  filterChats,
  type ChatFilter,
  type ChatItem,
  type NavTabId,
} from "@/data/mockInbox";
import { InboxHeader } from "@/components/inbox/InboxHeader";
import { DiscoverBanner } from "@/components/inbox/DiscoverBanner";
import { OnlineStatusRow } from "@/components/inbox/OnlineStatusRow";
import { ChatList } from "@/components/inbox/ChatList";
import { BottomNav } from "@/components/inbox/BottomNav";
import { TabPlaceholder } from "@/components/inbox/TabPlaceholder";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DARKVALE ID — Inbox Chat" },
      { name: "description", content: "Chat • Temukan Teman • Lebih Dekat di DARKVALE ID" },
      { property: "og:title", content: "DARKVALE ID — Inbox Chat" },
      { property: "og:description", content: "Chat • Temukan Teman • Lebih Dekat di DARKVALE ID" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InboxPage,
});

function InboxPage() {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [chats, setChats] = useState<ChatItem[]>(() => [...CHAT_ITEMS]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<ChatFilter>("Semua");
  const [activeTab, setActiveTab] = useState<NavTabId>("beranda");
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [selectedStatusId, setSelectedStatusId] = useState<string | null>(null);

  const visibleChats = useMemo(
    () => filterChats(chats, activeFilter, searchQuery),
    [chats, activeFilter, searchQuery],
  );

  function handleFocusSearch() {
    setActiveTab("beranda");
    requestAnimationFrame(() => searchInputRef.current?.focus());
  }

  function handleSelectChat(chatId: string) {
    setSelectedChatId(chatId);
    setChats((prev) =>
      prev.map((item) => (item.id === chatId ? { ...item, unreadCount: 0 } : item)),
    );
  }

  return (
    <div className="min-h-dvh w-full bg-background text-foreground">
      <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-background sm:border-x sm:border-border/50">
        <InboxHeader onSearchClick={handleFocusSearch} onMoreClick={() => setActiveTab("profil")} />

        {activeTab === "beranda" ? (
          <main className="flex flex-1 flex-col">
            <div className="px-5">
              <label className="flex h-11 items-center gap-3 rounded-full border border-border bg-card px-4 text-[14px] text-muted-foreground transition-colors focus-within:border-accent/70">
                <Search className="size-4 shrink-0" strokeWidth={2} />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Cari chat atau teman..."
                  aria-label="Cari chat atau teman"
                  className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Hapus pencarian"
                    className="grid size-6 shrink-0 place-items-center rounded-full text-muted-foreground hover:text-foreground"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </label>
            </div>

            <DiscoverBanner onFindFriends={() => setActiveTab("temukan")} />

            <OnlineStatusRow
              statuses={ONLINE_STATUSES}
              selectedStatusId={selectedStatusId}
              onSelectStatus={(status) =>
                setSelectedStatusId((current) => (current === status.id ? null : status.id))
              }
              onAddStatus={() => setSelectedStatusId("statusmu")}
            />

            <ChatList
              chats={visibleChats}
              activeFilter={activeFilter}
              selectedChatId={selectedChatId}
              onFilterChange={setActiveFilter}
              onSelectChat={handleSelectChat}
            />
          </main>
        ) : (
          <main className="flex flex-1 flex-col">
            <TabPlaceholder tab={activeTab} onBackToInbox={() => setActiveTab("beranda")} />
          </main>
        )}

        <BottomNav activeTab={activeTab} notificationCount={8} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}
