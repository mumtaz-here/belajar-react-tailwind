// src/App.jsx
import Button from './components/Button';
import arrowRight from './assets/icons/airplane.svg';

function App() {
  return (
    <div className="p-10 space-y-4">
      <Button text="Lanjut" icon={arrowRight} iconPosition="right" />
      <Button text="Selesai" />
    </div>
  );
}

export default App;