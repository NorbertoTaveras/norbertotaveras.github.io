import { useLocation } from 'react-router-dom';
import { detailNavigationForPath } from '../data/detailNavigation';
import { BackLink } from './BackLink';

export function DetailBackLink({ className = 'mb-8' }: { className?: string }) {
  const location = useLocation();
  const navigation = detailNavigationForPath(location.pathname, location.state);

  if (!navigation) return null;

  return (
    <div className={className} data-testid="detail-back-navigation">
      <BackLink className="mb-0" to={navigation.backTo}>
        {navigation.backLabel}
      </BackLink>
    </div>
  );
}
