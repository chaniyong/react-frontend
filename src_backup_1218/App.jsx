// import ApiCheck from './api/ApiCheck';
// import StaticBookPage from './practice/StaticBookPage';

// export default function App() {
//   return (
//     <>
//       <ApiCheck />
//       <StaticBookPage />
//     </>
//   );
// }

import TrafficLight from './practice/TrafficLight';

function App() {
    return (
        <>
            <TrafficLight size={100} />
            <TrafficLight size={70} />
            <TrafficLight size={40} />
        </>
    );
}

export default App;