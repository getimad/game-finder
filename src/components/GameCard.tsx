import { Link } from 'react-router-dom';
import { Card, CardBody, Image, Heading, HStack } from '@chakra-ui/react';
import Game from '../interfaces/Game';
import PlatformIconList from './PlatformIconList';
import CriticScore from './CriticScore';
import getCroppedImageUrl from '../services/get-cropped-image-url';
import nullBackgroundImage from '../assets/null-image-white.svg';

interface Props {
  game: Game;
}

function GameCard({ game }: Props) {
  return (
    <Link
      to={`/games/${game.slug}`}
      state={{ imageUri: game.background_image }}
      style={{ textDecoration: 'none' }}
    >
      <Card
        variant='filled'
        borderRadius={10}
        overflow='hidden'
        boxShadow='lg'
        transition='transform 0.2s ease-in-out'
        _hover={{ transform: 'scale(1.03)' }}
      >
        <Image
          alt={`${game.name} cover art`}
          minHeight={200}
          src={game.background_image === null ? nullBackgroundImage : getCroppedImageUrl(game.background_image)}
        />
        <CardBody paddingY={2}>
          <HStack alignItems='center' justifyContent='space-between'>
            <PlatformIconList platforms={game.parent_platforms.map(p => p.platform)} />
            <CriticScore score={game.metacritic} />
          </HStack>
          <Heading fontSize='lg' paddingTop={1}>{game.name}</Heading>
        </CardBody>
      </Card>
    </Link>
  );
}

export default GameCard;
