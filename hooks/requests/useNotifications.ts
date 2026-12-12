import notifee, { AndroidImportance, AuthorizationStatus } from '@notifee/react-native';
import { Platform } from 'react-native';
import { characterLinkPrefix } from '../../config/linking';

export const useNotifications = () => {
  const handleNotification = async (id: string) => {
    let { authorizationStatus } = await notifee.getNotificationSettings();

    if (authorizationStatus < AuthorizationStatus.AUTHORIZED) {
      ({ authorizationStatus } = await notifee.requestPermission());
    }

    if (authorizationStatus < AuthorizationStatus.AUTHORIZED) {
      return;
    }

    const channelId =
      Platform.OS === 'android'
        ? await notifee.createChannel({
            id: 'character-reminders',
            name: 'Напоминания о персонажах',
            importance: AndroidImportance.HIGH,
          })
        : undefined;

    await notifee.displayNotification({
      title: 'Персонаж',
      body: 'Открыть карточку персонажа',
      data: { deepLink: `${characterLinkPrefix}${id}` },
      android: channelId
        ? { channelId, pressAction: { id: 'default' } }
        : undefined,
    });
  };

  return { handleNotification };
};
