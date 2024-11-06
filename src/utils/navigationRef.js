import { createNavigationContainerRef } from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef();

export function getCurrentRoute() {
  if (navigationRef.isReady()) {
    let route = navigationRef.getCurrentRoute();
    return route ? route.name : null;
  }
  return null;
}

export function navigate(name, param){
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, param)
  }
}