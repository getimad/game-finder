import { ArrowBackIcon } from '@chakra-ui/icons';
import { Box, Button, Heading, Text } from '@chakra-ui/react';
import { isRouteErrorResponse, useNavigate, useRouteError } from 'react-router-dom';
import Seo, { SITE_URL } from '../components/Seo';

function ErrorPage() {
  const error = useRouteError();
  const navigate = useNavigate();

  const errorMessage = isRouteErrorResponse(error) ? 'This page does not exist!' : 'An unexpected error occurred!';

  return (
    <>
      <Seo
        title='Page Not Found | Game Finder'
        description='The requested Game Finder page could not be found.'
        canonicalPath='/'
        noIndex
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Page Not Found',
          url: SITE_URL
        }}
      />
      <Box as='main' padding={5}>
        <Heading>Oops!</Heading>
        <Text>{errorMessage}</Text>
        <Button
          marginTop={5}
          leftIcon={<ArrowBackIcon />}
          onClick={() => navigate('/')}
        >
          Return To Home Page
        </Button>
      </Box>
    </>
  );
}

export default ErrorPage;
