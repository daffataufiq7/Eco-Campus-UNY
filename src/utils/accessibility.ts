import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

export function usePageTitle(pageTitle?: string) {
  useEffect(() => {
    if (!pageTitle) {
      document.title = `${siteConfig.projectName} | Gerakan Pemilahan Sampah Mahasiswa`;
    } else {
      document.title = `${pageTitle} — ${siteConfig.projectName}`;
    }
  }, [pageTitle]);
}
