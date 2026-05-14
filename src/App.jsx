      import { BrowserRouter, Routes, Route } from "react-router-dom";

      import Home from "./pages/Home";
      import Signup from "./pages/Signup";
      import Login from "./pages/Login";

      import WorkerDashboard from "./pages/WorkerDashboard";
      import AdminDashboard from "./pages/AdminDashboard";

      function App() {
        return (
          <BrowserRouter>
            <Routes>
              <Route
    path="/signup"
    element={<Signup />}
  />

              <Route
        path="/login"
        element={<Login />}
      />

              <Route
                path="/"
                element={<Home />}
              />

              <Route
                path="/worker"
                element={<WorkerDashboard />}
              />

              <Route
                path="/admin"
                element={<AdminDashboard />}
              />

            </Routes>
          </BrowserRouter>
        );
      }

      export default App;