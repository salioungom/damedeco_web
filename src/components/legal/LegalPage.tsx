import {
  Box,
  Button,
  Container,
  Grid,
  Link,
  Paper,
  Typography,
} from '@mui/material';

export interface LegalSection {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface LegalHighlight {
  label: string;
  value: string;
}

interface LegalPageProps {
  eyebrow?: string;
  title: string;
  updated?: string;
  intro?: string;
  highlights?: LegalHighlight[];
  sections: LegalSection[];
  whatsappUrl?: string;
}

function SectionContent({ children }: { children: React.ReactNode }) {
  return (
    <Typography
      variant="body1"
      component="div"
      sx={{
        color: 'text.primary',
        '& p': { mb: 2 },
        '& p:last-child': { mb: 0 },
        '& ul': { pl: 3, mb: 2 },
        '& li': { mb: 0.5 },
      }}
    >
      {children}
    </Typography>
  );
}

export default function LegalPage({
  eyebrow = 'Informations légales',
  title,
  updated,
  intro,
  highlights,
  sections,
  whatsappUrl,
}: LegalPageProps) {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
      <Box component="main">
        <Typography variant="overline" color="primary.main" sx={{ display: 'block' }}>
          {eyebrow}
        </Typography>
        <Typography variant="h2" component="h1" sx={{ mt: 1, mb: 1 }}>
          {title}
        </Typography>
        {updated && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {updated}
          </Typography>
        )}
        {intro && (
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: '62ch', mb: 5 }}
          >
            {intro}
          </Typography>
        )}

        {highlights && highlights.length > 0 && (
          <Paper
            variant="outlined"
            sx={{
              p: 3,
              mb: 5,
              borderLeft: 4,
              borderColor: 'primary.main',
            }}
          >
            <Typography variant="overline" color="primary.main" sx={{ display: 'block', mb: 2 }}>
              En bref
            </Typography>
            <Grid container spacing={2}>
              {highlights.map((item) => (
                <Grid key={item.label} size={{ xs: 12, sm: 6 }}>
                  <Typography variant="overline" color="text.secondary" sx={{ display: 'block' }}>
                    {item.label}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {item.value}
                  </Typography>
                </Grid>
              ))}
            </Grid>
          </Paper>
        )}

        <Grid container spacing={6}>
          <Grid
            size={{ xs: 12, md: 3 }}
            sx={{ display: { xs: 'none', md: 'block' } }}
          >
            <Box component="nav" aria-label="Sommaire" sx={{ position: 'sticky', top: 96 }}>
              <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
                Sommaire
              </Typography>
              {sections.map((section, index) => (
                <Link
                  key={section.id}
                  href={`#${section.id}`}
                  underline="hover"
                  sx={{
                    display: 'block',
                    py: 0.5,
                    fontSize: '0.875rem',
                    color: 'text.secondary',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {String(index + 1).padStart(2, '0')} — {section.title}
                </Link>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 9 }}>
            {sections.map((section, index) => (
              <Box
                key={section.id}
                component="section"
                id={section.id}
                sx={{
                  scrollMarginTop: 96,
                  py: 4,
                  borderTop: index === 0 ? 0 : 1,
                  borderColor: 'divider',
                }}
              >
                <Typography
                  variant="overline"
                  color="primary.main"
                  sx={{ display: 'block', mb: 0.5 }}
                >
                  {String(index + 1).padStart(2, '0')}
                </Typography>
                <Typography variant="h5" component="h2" sx={{ mb: 2 }}>
                  {section.title}
                </Typography>
                <SectionContent>{section.content}</SectionContent>
              </Box>
            ))}

            {whatsappUrl && (
              <Paper
                sx={{
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  p: 3,
                  borderRadius: 3,
                  textAlign: 'center',
                  mt: 2,
                }}
              >
                <Typography variant="h6" component="p" sx={{ mb: 2 }}>
                  Une question sur nos produits ou une commande en gros ?
                </Typography>
                <Button
                  variant="contained"
                  color="inherit"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Écrire sur WhatsApp
                </Button>
              </Paper>
            )}
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}
