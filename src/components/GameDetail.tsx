import { Box, Center, Heading, Spinner } from '@chakra-ui/react';
import useGame from '../hooks/useGame';
import ExtandableText from '../components/ExtandableText';
import GameAttributes from '../components/GameAttributes';
import Seo, { SITE_URL } from './Seo';

interface Props {
  gameSlug: string | undefined;
}

function GameDetail({ gameSlug }: Props) {
  const { data, isLoading, error } = useGame(gameSlug!);

  if (error) {
    return (
      <>
        <Seo
          title='Game Not Found | Game Finder'
          description='The requested game could not be found on Game Finder.'
          canonicalPath={`/games/${gameSlug || ''}`}
          noIndex
          structuredData={{
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Game Not Found',
            url: `${SITE_URL}/games/${gameSlug || ''}`
          }}
        />
        <p>{error.message}</p>
      </>
    );
  }

  if (isLoading || !data) {
    return (
      <>
        <Seo
          title='Game Details | Game Finder'
          description='Explore game details, screenshots, genres, platforms, and release information on Game Finder.'
          canonicalPath={`/games/${gameSlug || ''}`}
          structuredData={{
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Game Details',
            url: `${SITE_URL}/games/${gameSlug || ''}`
          }}
        />
        <Center w='100%' h='90vh'>
          <Spinner
            thickness='4px'
            speed='0.65s'
            size='lg'
          />
        </Center>
      </>
    );
  }

  const description = data.description_raw
    .replace(/\s+/g, ' ')
    .trim();
  const metaDescription = description.length > 160
    ? `${description.slice(0, 157)}...`
    : description || `Learn more about ${data.name}, including screenshots, platforms, genres, and release information.`;

  return (
    <>
      <Seo
        title={`${data.name} - Game Details | Game Finder`}
        description={metaDescription}
        canonicalPath={`/games/${data.slug}`}
        image={data.background_image}
        type='article'
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'VideoGame',
          name: data.name,
          url: `${SITE_URL}/games/${data.slug}`,
          description: metaDescription,
          image: data.background_image || undefined,
          datePublished: data.released || undefined,
          genre: data.genres.map(genre => genre.name),
          gamePlatform: data.parent_platforms.map(
            ({ platform }) => platform.name
          ),
          isPartOf: {
            '@type': 'WebApplication',
            name: 'Game Finder',
            url: SITE_URL
          }
        }}
      />
      <Box width='100%'>
        <Heading
          as='h1'
          fontSize={{ base: '5xl', xl: '6xl' }}
          marginBottom='1.5rem'
        >
          {data.name}
        </Heading>
        <ExtandableText title='About'>
          {data.description_raw}
        </ExtandableText>
        <GameAttributes game={data} />
      </Box>
    </>
  );
}

export default GameDetail;
