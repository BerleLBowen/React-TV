import { useState, useEffect } from 'react';
import { tvShows as shows } from './shows/data';
import EpisodeList from './episodes/EpisodeList';
import EpisodeDetails from './episodes/EpisodeDetails';

function ShowSelection({ shows, setSelectedShow }) {
  return (
    <nav>
      {shows.map((show) => (
        <a 
          key={show.name} 
          className="show" 
          href="#"
          onClick={(e) => {
            e.preventDefault(); 
            setSelectedShow(show);
          }}
        >
          {show.name}
        </a>
      ))}
    </nav>
  );
}

function ShowDetails({ show }) {
  const [selectedEpisode, setSelectedEpisode] = useState(null);
  useEffect(() => {
    setSelectedEpisode(null);
  }, [show]);

  if (!show) {
    return <p>Please select a show to see more details.</p>;
  }

  return (
    <div className="show-content">
      <EpisodeList 
        episodes={show.episodes} 
        onEpisodeClick={setSelectedEpisode} 
      />
      <EpisodeDetails episode={selectedEpisode} />
    </div>
  );
}

export default function App() {
  const [allShows] = useState(shows);

  const [selectedShow, setSelectedShow] = useState(null);

  return (
    <div className="app-container">
      <header>
        <ShowSelection 
          shows={allShows} 
          setSelectedShow={setSelectedShow} 
        />
      </header>
      <main>
        <ShowDetails show={selectedShow} />
      </main>
    </div>
  );
}