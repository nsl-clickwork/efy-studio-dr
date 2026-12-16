import LegalPage from '@/app/components/LegalPage/LegalPage';
import { agb } from '@/app/data/agb';

export const metadata = {
  title: 'AGB',
  description: 'Allgemeine Geschäftsbedingungen von EFY STUDIOS für Kurse, Trainings und Online-Angebote – Boutique Pilates in Lichterfelde West, Berlin.',
};

export default function AgbPage() {
  return <LegalPage doc={agb} trKey="agb" />;
}
