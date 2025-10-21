import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

type Potato = {
  weight: Number;
  origin: string;
  char: 's';
};

function App() {
  const [count, setCount] = useState<any>();

  const handleClickedAButton = () => {
    setCount('Karekles');
  };

  let potato: Potato = {
    origin: 'Naxos',
    weight: 1,
  };

  let anonymousPotato = {
    origin: 'Paros',
  };

  console.log(potato);
  console.log(anonymousPotato);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h2>H Xara Mathainei</h2>
      <div className="card">
        <button onClick={() => setCount((count: string) => count + count)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

function kalispera(farmer: PotatoHandler) {
  farmer = '';
}
export default App;
