import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/organisateur/Login';
import CreerEvenement from './pages/organisateur/CreerEvenement';
import TableauDeBord from './pages/organisateur/TableauDeBord';
import PageEvenement from './pages/participant/PageEvenement';
import Inscription from './pages/participant/Inscription';
import ScannerQRCode from './components/ScannerQRCode';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/organisateur/login" element={<Login />} />
        <Route path="/organisateur/creer-evenement" element={<CreerEvenement />} />
        <Route path="/organisateur/tableau-de-bord" element={<TableauDeBord />} />
        <Route path="/evenements/:id" element={<PageEvenement />} />
        <Route path="/evenements/:id/inscription" element={<Inscription />} />
        <Route path="/scanner" element={<ScannerQRCode />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App; 