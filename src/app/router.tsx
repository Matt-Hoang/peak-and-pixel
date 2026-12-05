import { Route, Routes } from 'react-router';

import { AppLayout } from '../components/layout/AppLayout';
import { DashboardPage } from '../features/dashboard/pages/DashboardPage';

function PlaceholderPage({ title }: { title: string }) {
  return <h1>{title}</h1>;
}

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="explore" element={<PlaceholderPage title="Explore" />} />
        <Route
          path="activities"
          element={<PlaceholderPage title="Activities" />}
        />
        <Route
          path="activities/:activityId"
          element={<PlaceholderPage title="Community" />}
        />
        <Route
          path="photography"
          element={<PlaceholderPage title="Photography" />}
        />
        <Route
          path="journal"
          element={<PlaceholderPage title="My Journal" />}
        />
      </Route>
    </Routes>
  );
}
