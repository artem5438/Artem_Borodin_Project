import notifee, { EventType, type Event, type Notification } from '@notifee/react-native';
import { createNavigationContainerRef, type LinkingOptions } from '@react-navigation/native';
import { Linking } from 'react-native';

export type RootStackParamList = {
  Home: undefined;
  Character: { id: string };
};

const appLinkPrefix = 'myappborodin://';
export const characterLinkPrefix = `${appLinkPrefix}character/`;
export const navigationRef = createNavigationContainerRef<RootStackParamList>();

const handledNotificationIds = new Set<string>();
let pendingNotificationLink: string | undefined;
let notificationLinkListener: ((url: string) => void) | undefined;

function readNotificationLink(notification?: Notification) {
  const url = notification?.data?.deepLink;

  if (typeof url !== 'string' || !url.startsWith(characterLinkPrefix)) {
    return undefined;
  }

  if (notification?.id) {
    if (handledNotificationIds.has(notification.id)) {
      return undefined;
    }

    handledNotificationIds.add(notification.id);
  }

  return url;
}

export function openPendingNotificationLink() {
  if (pendingNotificationLink && notificationLinkListener && navigationRef.isReady()) {
    const url = pendingNotificationLink;
    pendingNotificationLink = undefined;
    notificationLinkListener(url);
  }
}

export function handleNotificationPress({ type, detail }: Event) {
  if (type !== EventType.PRESS) {
    return;
  }

  const url = readNotificationLink(detail.notification);

  if (url) {
    pendingNotificationLink = url;
    openPendingNotificationLink();
  }
}

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [appLinkPrefix],
  config: {
    initialRouteName: 'Home',
    screens: {
      Home: 'characters',
      Character: 'character/:id',
    },
  },
  async getInitialURL() {
    const url = await Linking.getInitialURL();

    if (typeof url === 'string') {
      return url;
    }

    const initialNotification = await notifee.getInitialNotification();
    return readNotificationLink(initialNotification?.notification);
  },
  subscribe(listener) {
    const subscription = Linking.addEventListener('url', ({ url }) => listener(url));

    notificationLinkListener = listener;
    openPendingNotificationLink();

    return () => {
      subscription.remove();
      notificationLinkListener = undefined;
    };
  },
};
