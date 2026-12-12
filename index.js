/**
 * @format
 */

import { AppRegistry } from 'react-native';
import notifee from '@notifee/react-native';
import App from './App';
import { name as appName } from './app.json';
import { handleNotificationPress } from './config/linking';

notifee.onForegroundEvent(handleNotificationPress);
notifee.onBackgroundEvent(async event => {
  handleNotificationPress(event);
});

AppRegistry.registerComponent(appName, () => App);
