import '@fontsource-variable/inter';
import '@fontsource-variable/geologica';
import '@fontsource-variable/podkova';
import '@fontsource/poppins';
import { ThemeProvider } from 'next-themes';
import { BarProvider } from '@/context/BarContext';
import './globals.css';

export const metadata = {
  title: 'BarOS - Sistema Inteligente de Gestão',
  description: 'Sistema inteligente de gestão para bares e restaurantes com IA integrada',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <BarProvider>
            {children}
          </BarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

