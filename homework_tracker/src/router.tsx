import { createBrowserRouter, redirect } from "react-router";
import AppLayout from "./components/layout/AppLayout";
import ErrorPage from "./pages/ErrorPage";
import LoadingScreen from "./components/ui/LoadingScreen";
import TaskListPage from "./pages/TaskListPage";
import TaskDetailPage from "./pages/TaskDetailPage";
import TaskFormPage from "./pages/TaskFormPage";
import NotFoundPage from "./pages/NotFoundPage";
import { taskFormLoader, taskLoader, tasksLoader } from "./loaders/tasksLoader";
import { taskDetailAction, taskFormAction } from "./actions/taskActions";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <LoadingScreen />,
    children: [
      { index: true, loader: () => redirect("/tasks") },
      { path: "tasks", element: <TaskListPage />, loader: tasksLoader },
      {
        path: "tasks/new",
        element: <TaskFormPage />,
        loader: taskFormLoader,
        action: taskFormAction,
      },
      {
        path: "tasks/:id",
        element: <TaskDetailPage />,
        loader: taskLoader,
        action: taskDetailAction,
      },
      {
        path: "tasks/:id/edit",
        element: <TaskFormPage />,
        loader: taskFormLoader,
        action: taskFormAction,
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
