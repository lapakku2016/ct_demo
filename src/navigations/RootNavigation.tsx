import {useState} from 'react';
// @navigation
import AuthNavigation from './AuthNavigation';
import MainNavigation from './MainNavigation';

function RootNavigation() {
  const [isLogin] = useState(false);
  return isLogin ? <MainNavigation /> : <AuthNavigation />;
}

export default RootNavigation;
