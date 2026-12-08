import gradient49 from '@public/images/ns-img-537.png';
import Image from 'next/image';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const regionalHighlights = [
  {
    badge: 'Home Base',
    title: 'Vellore & Surrounding Belt',
    description:
      'Katpadi, Sathuvachari, Gandhi Nagar, Bagayam, Gudiyatham, Ranipet, Arcot, Ambur & Tirupathur.',
    href: '/locations/india/tamil-nadu/vellore',
  },
  {
    badge: 'Top 10 Districts',
    title: 'Top 10 Tamil Nadu Districts & Localities',
    description:
      'Chennai, Kancheepuram, Vellore, Thiruvallur, Salem, Coimbatore, Viluppuram, Tirunelveli, Madurai & Trichy.',
    href: '/locations/india/tamil-nadu',
  },
  {
    badge: 'Weekly Deals',
    title: 'Genuine Low-Price Starter Offers',
    description:
      'Select an affordable starter package and register your enquiry on our contact form to claim weekly benefits.',
    href: '/pricing',
  },
];

const DownloadApp = () => {
  return (
    <section aria-label="Tamil Nadu Coverage and Weekly Offers">
      <div className="main-container">
        <RevealAnimation delay={0.2}>
          <div className="bg-secondary dark:bg-background-5 relative overflow-hidden rounded-2xl px-6 py-[50px] md:rounded-4xl md:px-10 lg:py-[100px]">
            <RevealAnimation delay={0.4}>
              <figure className="pointer-events-none absolute top-[76%] left-1/2 w-full max-w-[1290px] -translate-x-1/2 rotate-[40deg] select-none md:top-[58%] xl:top-[45%]">
                <Image src={gradient49} alt="Decorative gradient backdrop" className="size-full object-cover" />
              </figure>
            </RevealAnimation>

            <div className="relative z-10 mb-[50px] space-y-5 text-center">
              <RevealAnimation delay={0.1}>
                <span className="badge badge-blur">Tamil Nadu Focus · Weekly Growth Deals</span>
              </RevealAnimation>
              <div className="space-y-3">
                <RevealAnimation delay={0.2}>
                  <h2 className="lg:text-heading-2 md:text-heading-3 sm:text-heading-4 text-heading-5 mx-auto max-w-[820px] text-white">
                    Rooted in Vellore. Serving Tamil Nadu&apos;s Top 10 Districts &amp; Connected Cities.
                  </h2>
                </RevealAnimation>
                <RevealAnimation delay={0.3}>
                  <p className="text-accent/70 mx-auto max-w-[680px]">
                    Affordable starter packages for first-time small businesses alongside custom software, mobile apps,
                    Reels editing, and growth retainers for established Tamil Nadu companies.
                  </p>
                </RevealAnimation>
              </div>
            </div>

            <div className="relative z-10 mx-auto grid max-w-[1080px] grid-cols-1 gap-6 md:grid-cols-3">
              {regionalHighlights.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="dark:bg-background-8/90 hover:border-primary-400 flex flex-col justify-between space-y-4 rounded-[20px] border border-white/10 bg-white/10 p-6 backdrop-blur-md transition-colors">
                  <div className="space-y-3">
                    <span className="badge badge-blur-light">{item.badge}</span>
                    <h3 className="text-heading-6 text-white">{item.title}</h3>
                    <p className="text-tagline-2 text-accent/75">{item.description}</p>
                  </div>
                  <span className="text-tagline-2 text-ns-green font-medium">Explore details →</span>
                </Link>
              ))}
            </div>

            <div className="relative z-10 mt-10 flex flex-wrap justify-center gap-4">
              <LinkButton
                href="/pricing"
                className="btn btn-primary btn-md hover:btn-white dark:hover:btn-accent">
                Select Package &amp; Claim Weekly Deal
              </LinkButton>
              <LinkButton
                href="/web-development-company-in-vellore"
                className="btn btn-white btn-md hover:btn-primary">
                Web Development in Vellore
              </LinkButton>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default DownloadApp;
