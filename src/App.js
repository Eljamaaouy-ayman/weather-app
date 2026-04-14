import { Button, Container } from 'react-bootstrap';
import { SearchBar } from './components/SearchBar/SearchBar';
import Wallpaper from './components/Wallpaper/Wallpaper';
import { Weather } from './components/weather/weather';

function App() {
  return (
    <div className="App">
      <Wallpaper></Wallpaper>
      <Container>
        <SearchBar></SearchBar>
        <Weather></Weather>

      </Container>
    </div>
  );
}

export default App;
