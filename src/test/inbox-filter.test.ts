import { describe, expect, it } from "vitest";
import { CHAT_ITEMS, filterChats } from "@/data/mockInbox";

describe("DARKVALE ID inbox filters", () => {
  it("shows all 6 mock chats when filter is Semua and query is empty", () => {
    expect(filterChats(CHAT_ITEMS, "Semua", "")).toHaveLength(6);
  });

  it("shows only group chats when filter is Grup", () => {
    const groups = filterChats(CHAT_ITEMS, "Grup", "");
    expect(groups.map((item) => item.name)).toEqual(["Sahabat Sejati"]);
  });

  it("shows only direct chats when filter is Chat", () => {
    const direct = filterChats(CHAT_ITEMS, "Chat", "");
    expect(direct).toHaveLength(5);
    expect(direct.every((item) => !item.isGroup)).toBe(true);
  });

  it("shows only online contacts when filter is Aktif", () => {
    const active = filterChats(CHAT_ITEMS, "Aktif", "");
    expect(active).toHaveLength(5);
    expect(active.every((item) => item.online)).toBe(true);
  });

  it("filters chats live by name or last message", () => {
    expect(filterChats(CHAT_ITEMS, "Semua", "rara").map((c) => c.name)).toEqual(["Rara Ayu"]);
    expect(filterChats(CHAT_ITEMS, "Semua", "malam ini").map((c) => c.name)).toEqual([
      "Rizky Gaming",
    ]);
  });
});