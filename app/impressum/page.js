import LegalPage from '@/app/components/LegalPage/LegalPage';
import { impressum } from '@/app/data/impressum';

export const metadata = {
  title: 'Impressum',
  description: 'Impressum von EFY STUDIOS – Anbieterkennzeichnung nach § 5 DDG. Boutique Pilates in Lichterfelde West, Berlin.',
};

export default function ImpressumPage() {
  return <LegalPage doc={impressum} trKey="impressum" />;
}
