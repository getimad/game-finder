import { Grid, Show, GridItem } from '@chakra-ui/react';
import GameBar from '../components/GameBar';
import GameGrid from '../components/GameGrid';
import GameHeading from '../components/GameHeading';
import GenreList from '../components/GenreList';
import Seo, { PORTFOLIO_URL, SITE_URL } from '../components/Seo';

function HomePage() {
  return (
    <>
      <Seo
        title='Game Finder - Discover Your Next Video Game'
        description='Browse video games by genre, platform, and rating, then explore release dates, screenshots, and detailed game profiles. A portfolio project by iez.me.'
        canonicalPath='/'
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'Game Finder',
          url: SITE_URL,
          description: 'Discover video games by genre, platform, rating, and release date.',
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'Web',
          isPartOf: {
            '@type': 'WebSite',
            name: 'iez.me Portfolio',
            url: PORTFOLIO_URL
          }
        }}
      />
      <Grid
        as='main'
        templateAreas={{
          base: `'main'`,
          lg: `'aside main'`
        }}
        gridTemplateColumns={{
          base: '1fr',
          lg: '250px 1fr'
        }}
      >
        <Show above='lg'>
          <GridItem area='aside' marginX='3rem'>
            <GenreList />
          </GridItem>
        </Show>
        <GridItem area='main' marginX='3rem'>
          <GameHeading />
          <GameBar />
          <GameGrid />
        </GridItem>
      </Grid>
    </>
  );
}

export default HomePage;
