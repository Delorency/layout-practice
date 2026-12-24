import { Outlet } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

function App() {
  return (
    <div>
      {/* Шапка */}
      <Header />
      <main>
        <Outlet />
      </main>
      {/* Подвал */}
      <Footer />
    </div>
  );
}

export default App;