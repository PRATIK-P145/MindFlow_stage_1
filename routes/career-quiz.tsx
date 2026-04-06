import { createRoute } from '@tanstack/react-router';
import { Route as rootRoute } from './__root';
import CareerQuiz from '../components/CareerQuiz';

export const careerQuizRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/career-quiz',
  component: CareerQuiz,
});
