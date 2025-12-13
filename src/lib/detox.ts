export function isDetoxActiveHelper(
    startTime: string,
    endTime: string,
    currentTime: Date = new Date()
): boolean {
    // Convert current time to JST string "HH:mm" to compare with settings
    // Using Intl to handle timezone consistently
    const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });

    const [{ value: currentHour }, , { value: currentMinute }] = formatter.formatToParts(currentTime);
    const nowTime = `${currentHour}:${currentMinute}`;

    const [startH, startM] = startTime.split(":").map(Number);
    const [endH, endM] = endTime.split(":").map(Number);
    const [nowH, nowM] = nowTime.split(":").map(Number);

    const startMinutes = startH * 60 + startM;
    const endMinutes = endH * 60 + endM;
    const nowMinutes = nowH * 60 + nowM;

    if (startMinutes <= endMinutes) {
        // Standard range (e.g., 09:00 to 17:00)
        return nowMinutes >= startMinutes && nowMinutes < endMinutes;
    } else {
        // Overnight range (e.g., 23:00 to 07:00)
        return nowMinutes >= startMinutes || nowMinutes < endMinutes;
    }
}
