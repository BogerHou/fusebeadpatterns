import SiteHeader from '@/components/layout/SiteHeader';

export default function GuideHeader({ pathname }: { pathname?: string }) {
    return <SiteHeader active="guides" pathname={pathname} />;
}
