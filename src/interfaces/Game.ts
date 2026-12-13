import Genre from './Genre';
import Platform from './Platform';

interface Game {
  id: number;
  slug: string;
  name: string;
  description_raw: string;
  background_image: string | null;
  genres: Genre[];
  parent_platforms: { platform: Platform }[];
  metacritic: number;
  released: string;
  website: string;
}

export default Game;
