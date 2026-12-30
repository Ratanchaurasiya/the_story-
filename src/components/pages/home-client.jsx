'use client';

import HomePage from '../../views/home-page';
import { useAppActions } from '../providers/client-shell';

export default function HomeClient() {
  const { openBrochure, showToast } = useAppActions();
  return <HomePage onOpenBrochure={openBrochure} onShowToast={showToast} />;
}
