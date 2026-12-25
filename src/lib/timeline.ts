import { monthIndex } from "~/lib/career";

/** Dots on the timeline, from its first month up to and including this one */
export function monthCount(today = new Date()) {
    return monthIndex(today.getFullYear(), today.getMonth() + 1) + 1;
}
