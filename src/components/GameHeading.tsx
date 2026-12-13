import { Heading } from '@chakra-ui/react';
import useGenres from '../hooks/useGenres';
import usePlatforms from '../hooks/usePlatforms';
import useGameQueryStore from '../store';

function GameHeading() {
  const gameQuery = useGameQueryStore(s => s.gameQuery);

  const { data: genreData } = useGenres();
  const genre = genreData?.results.find(genre => genre.id === gameQuery.genreId);

  const { data: platformData } = usePlatforms();
  const platform = platformData?.results.find(platform => platform.id === gameQuery.platformId);

  const filters = [platform?.name, genre?.name].filter(Boolean).join(' ');
  const content = filters ? `${filters} Games` : 'Discover games';

  return (
    <Heading as='h1' fontSize={['5xl', '6xl']}>
      {content}
    </Heading>
  );
}

export default GameHeading;
