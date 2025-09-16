import {useUserStore} from '../store/user-store';
// @navigation
import AuthNavigation from './AuthNavigation';
import MainNavigation from './MainNavigation';

function RootNavigation() {
  const {id} = useUserStore();
  return id ? <MainNavigation /> : <AuthNavigation />;
}

export default RootNavigation;
