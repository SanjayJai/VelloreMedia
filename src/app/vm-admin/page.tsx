import VmAdminDashboard from '@/components/admin/VmAdminDashboard';
import { getAdminSessionFromCookies } from '@/lib/auth';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'VM-Admin Dashboard | VelloreMedia',
  robots: { index: false, follow: false },
};

const VmAdminPage = async () => {
  const session = await getAdminSessionFromCookies();
  return (
    <main className="bg-background-3 dark:bg-background-7 min-h-screen">
      <VmAdminDashboard initialAdminEmail={session?.email ?? null} />
    </main>
  );
};

export default VmAdminPage;
