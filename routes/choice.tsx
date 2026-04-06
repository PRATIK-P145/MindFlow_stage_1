import { createRoute } from '@tanstack/react-router';
import { Route as rootRoute } from './__root';
import ChoicePage from '../components/ChoicePage';

export const choiceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/choice',
  component: ChoicePage,
});
