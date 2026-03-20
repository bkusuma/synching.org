/*
Copyright (c) 2026 bkusuma.
This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain one at http://mozilla.org/MPL/2.0/.
*/

export function formatTimestamp(input?: Date | string | null): string {
  if (!input) return "DATA CORRUPTED - TIMESTAMP UNKNOWN";

  const date = input instanceof Date ? input : new Date(input);

  if (Number.isNaN(date.getTime())) {
    return "DATA CORRUPTED - TIMESTAMP UNKNOWN";
  }

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "UTC",
  })
    .format(date)
    .replace(",", "");
}

export function sortByTimestampDescending<T extends { data: { timestamp?: Date | null; synch_id?: string } }>(
  entries: T[]
): T[] {
  return [...entries].sort((left, right) => {
    const leftTime = left.data.timestamp ? left.data.timestamp.getTime() : -1;
    const rightTime = right.data.timestamp ? right.data.timestamp.getTime() : -1;

    if (leftTime === rightTime) {
      return (left.data.synch_id || "").localeCompare(right.data.synch_id || "");
    }

    return rightTime - leftTime;
  });
}
