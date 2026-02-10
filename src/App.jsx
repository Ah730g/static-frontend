import { RouterProvider } from 'react-router-dom';
import route from './router/index.jsx';
import { LanguageProvider } from './contexts/LanguageContext';
import { DarkModeProvider } from './contexts/DarkModeContext';
import { UserProvider } from './contexts/UserContext';

function App() {
  return (
    <DarkModeProvider>
      <LanguageProvider>
        <UserProvider>
          <RouterProvider router={route} />
        </UserProvider>
      </LanguageProvider>
    </DarkModeProvider>
  );
}

export default App;
