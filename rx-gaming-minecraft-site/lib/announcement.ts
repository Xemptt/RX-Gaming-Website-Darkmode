import settings from "@/store-settings.json";

const deadline = settings.announcementEndsAt ? Date.parse(settings.announcementEndsAt) : null;

// An empty deadline means an untimed offer. Never advertise an invalid deadline.
export function announcementTimeLeftMs(now: number): number | null {
  if (deadline === null) return null;
  return Number.isFinite(deadline) ? Math.max(0, deadline - now) : 0;
}
