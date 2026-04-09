import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Signin from './pages/Signin';
import Signup from './pages/Signup';
import Layout from './Layout';
import Home from './pages/Home';
import WorkflowEditor from './pages/WorkflowEditor';
import ExecutionList from './pages/ExecutionList';
import CredentialList from './pages/CredentialList';
import { useSetAtom } from 'jotai';
import { currentUserAtom } from './modules/auth/current-user.state';
import { useEffect, useState } from 'react';
import { authRepository } from './modules/auth/auth.repository';
import { Toaster } from 'sonner';

function App() {
  const setCurrentUser = useSetAtom(currentUserAtom);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const fetchCurrentUser = async () => {
    try {
      const user = await authRepository.getCurrentUser();
      setCurrentUser(user);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <div />;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/workflows/:id" element={<WorkflowEditor />} />
          <Route
            path="/workflows/:workflowId/executions"
            element={<ExecutionList />}
          />
          <Route path="/credentials" element={<CredentialList />} />
        </Route>
      </Routes>
      <Toaster richColors position="bottom-right" />
    </BrowserRouter>
  );
}

export default App;
