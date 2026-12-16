import LegalPage from '@/app/components/LegalPage/LegalPage';
import { datenschutz } from '@/app/data/datenschutz';

export const metadata = {
  title: 'Datenschutzerklärung',
  description: 'Datenschutzerklärung von EFY STUDIOS – Informationen zur Verarbeitung personenbezogener Daten. Boutique Pilates in Lichterfelde West, Berlin.',
};

export default function DatenschutzPage() {
  return <LegalPage doc={datenschutz} trKey="datenschutz" />;
}
