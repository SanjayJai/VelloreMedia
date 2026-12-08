import caseStudyImg from '@public/images/ns-img-380.png';
import Image from 'next/image';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';
import Breadcrumb from '../shared/seo/Breadcrumb';

const CaseStudy = () => {
  return (
    <section className="pt-32 pb-[50px] sm:pt-36 md:pt-42 lg:pb-[100px] xl:pt-[180px]">
      <div className="main-container">
        <div className="space-y-[60px]">
          <div className="max-w-[900px] space-y-4">
            <Breadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'Case Studies' },
              ]}
            />
            <RevealAnimation delay={0.1}>
              <span className="badge badge-green">Sample Delivery Blueprint</span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h1 className="text-heading-3 md:text-heading-2 font-normal">
                How VelloreMedia Approaches Engineering &amp; Growth Projects
              </h1>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p>
                We publish verified client results only with explicit client permission—never invented brands or
                fabricated percentages. Below is our standard project execution blueprint used for small businesses and
                growing organizations across Vellore, Tamil Nadu, and India.
              </p>
            </RevealAnimation>
          </div>

          <RevealAnimation delay={0.4}>
            <figure className="max-w-[1288px] overflow-hidden rounded-4xl">
              <Image
                src={caseStudyImg}
                alt="VelloreMedia project execution and analytics blueprint"
                width={1290}
                height={800}
                className="h-auto w-full object-cover"
              />
            </figure>
          </RevealAnimation>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="dark:bg-background-8 space-y-4 rounded-[20px] bg-white p-8">
              <h2 className="text-heading-5">Common Business Challenges We Solve</h2>
              <ul className="space-y-3">
                <li className="text-secondary/80 dark:text-accent/80 flex gap-3">
                  <span className="text-primary-500 font-bold">•</span>
                  <span>Slow or outdated websites that fail to convert mobile visitors into calls or WhatsApp leads.</span>
                </li>
                <li className="text-secondary/80 dark:text-accent/80 flex gap-3">
                  <span className="text-primary-500 font-bold">•</span>
                  <span>Manual spreadsheet tracking across branches that slows down billing, inventory, and follow-ups.</span>
                </li>
                <li className="text-secondary/80 dark:text-accent/80 flex gap-3">
                  <span className="text-primary-500 font-bold">•</span>
                  <span>Disconnected ad campaigns without Search Console, Meta Pixel, or local SEO tracking.</span>
                </li>
              </ul>
            </div>

            <div className="dark:bg-background-8 space-y-4 rounded-[20px] bg-white p-8">
              <h2 className="text-heading-5">How We Measure Real Outcomes</h2>
              <ul className="space-y-3">
                <li className="text-secondary/80 dark:text-accent/80 flex gap-3">
                  <span className="text-primary-500 font-bold">✓</span>
                  <span>Core Web Vitals and fast mobile load performance before launch.</span>
                </li>
                <li className="text-secondary/80 dark:text-accent/80 flex gap-3">
                  <span className="text-primary-500 font-bold">✓</span>
                  <span>Verified enquiry tracking across calls, WhatsApp clicks, and lead forms.</span>
                </li>
                <li className="text-secondary/80 dark:text-accent/80 flex gap-3">
                  <span className="text-primary-500 font-bold">✓</span>
                  <span>Transparent milestone handover and honest monthly search/ad reporting.</span>
                </li>
              </ul>
              <div className="pt-2">
                <Link href="/work" className="btn btn-primary btn-md hover:btn-secondary">
                  Explore Capabilities &amp; Work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
