# Smart Reminders & Notifications

**Domain**: Follow-up Reminders, Push Notifications
**Last Updated**: 2026-01-13
**Status**: 🔴 Not Started (Phase 2)

---

## 📋 Overview

Smart reminders help users follow up with contacts at the right time.

**Key Features**:
- Set custom follow-up reminders
- Auto-suggest reminders after card exchange
- Push notifications
- Recurring reminders
- Snooze functionality

---

## 🔧 Implementation

### Push Notifications Setup

**Library**: `expo-notifications`

```typescript
// /src/services/notificationService.ts
import * as Notifications from 'expo-notifications';
import { Reminder } from '@/types';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

// Request permissions
export const requestNotificationPermissions = async () => {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
};

// Schedule a reminder notification
export const scheduleReminder = async (reminder: Reminder) => {
  const notificationId = await Notifications.scheduleNotificationAsync({
    content: {
      title: reminder.title,
      body: reminder.description || 'Time to follow up!',
      data: { cardId: reminder.cardId, reminderId: reminder.id },
    },
    trigger: {
      date: reminder.dueDate,
    },
  });

  return notificationId;
};

// Cancel notification
export const cancelReminder = async (notificationId: string) => {
  await Notifications.cancelScheduledNotificationAsync(notificationId);
};
```

---

## 🎨 UI Components

### Add Reminder Modal
- Select date/time
- Quick options: "In 1 hour", "Tomorrow", "Next week"
- Custom message
- Recurring option

### Reminders List
- Upcoming reminders sorted by date
- Mark as complete
- Snooze (15min, 1 hour, tomorrow)
- Edit/delete

---

## 📝 Notes

This is Phase 2 feature. Focus on MVP first.

---

## 🔗 Related Files

- Card Model: [04-data-management.md](./04-data-management.md)
- Wallet UI: [01-core-dev.md](./01-core-dev.md)
