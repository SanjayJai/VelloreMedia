import { siteConfig } from '@/config/site';
import homeIcon from '@public/images/icons/home.svg';
import mailIcon from '@public/images/icons/mail-open.svg';
import phoneIcon from '@public/images/icons/phone-right.svg';
import gradientThree from '@public/images/ns-img-498.png';
import gradientTwo from '@public/images/ns-img-509.png';
import gradientOne from '@public/images/ns-img-510.png';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import RevealAnimation from '../animation/RevealAnimation';
import Breadcrumb from '../shared/seo/Breadcrumb';
import ContactForm from './ContactForm';

const contactInfoItems = [
  {
    id: 1,
    icon: homeIcon,
    title: 'Office Location',
    content: siteConfig.contact.addressLine1 ?? siteConfig.contact.addressPlaceholder,
    subNote: `${siteConfig.contact.city}, ${siteConfig.contact.state}, India`,
    link: null as string | null,
    gradient: gradientOne,
    gradientClass: 'top-[-187px] left-[174px] -rotate-[78deg]',
  },
  {
    id: 2,
    icon: mailIcon,
    title: 'Email Us',
    content: siteConfig.contact.email ?? siteConfig.contact.emailPlaceholder,
    subNote: siteConfig.contact.openingHours ?? siteConfig.contact.openingHoursPlaceholder,
    link: siteConfig.contact.email ? `mailto:${siteConfig.contact.email}` : null,
    gradient: gradientTwo,
    gradientClass: 'top-[-206px] left-[-36px] rotate-[62deg]',
  },
  {
    id: 3,
    icon: phoneIcon,
    title: '30-Min Callback & Instagram',
    content: 'Request Callback via Contact Form or Email',
    subNote: 'Follow @velloremedia.in on Instagram · Mobile number adding soon',
    link: siteConfig.social.instagram,
    gradient: gradientThree,
    gradientClass: 'top-[-184px] left-[-185px]',
    qrImage: '/velloremedia/shared/velloremedia-instagram-qr.png',
  },
];

const ContactInfo = () => {
  return (
    <section
      className="pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-20 xl:pt-[180px] xl:pb-[100px]"
      aria-label="Contact Information and Form">
      <div className="main-container">
        <div className="space-y-[60px]">
          <div className="mx-auto max-w-[720px] space-y-4 text-center">
            <div className="flex justify-center">
              <Breadcrumb
                items={[
                  { label: 'Home', href: '/' },
                  { label: 'Contact Us' },
                ]}
              />
            </div>
            <RevealAnimation delay={0.1}>
              <span className="badge badge-green">Vellore · Tamil Nadu · India</span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h1>Discuss Your Project With VelloreMedia</h1>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p>
                Whether you are launching your first business website in Vellore, scaling marketing across Tamil Nadu,
                or planning custom software anywhere in India, share your goals below for an honest consultation.
              </p>
            </RevealAnimation>
          </div>

          <div className="flex flex-col items-center justify-center gap-10 lg:flex-row lg:items-start lg:gap-8 xl:gap-[70px]">
            <div className="flex w-full flex-col gap-8 md:flex-row lg:w-auto lg:flex-col">
              {contactInfoItems.map((item) => (
                <RevealAnimation key={item.id} delay={0.3}>
                  <div className="bg-secondary dark:bg-background-6 relative w-full space-y-5 overflow-hidden rounded-[20px] p-10 text-center md:max-w-[371px]">
                    <figure
                      className={`pointer-events-none absolute size-[350px] overflow-hidden select-none ${item.gradientClass}`}>
                      <Image src={item.gradient} alt="Decorative gradient overlay" className="size-full object-cover" />
                    </figure>
                    <figure className="mx-auto size-10 overflow-hidden">
                      <Image src={item.icon} alt={`${item.title} icon`} className="size-full object-cover" />
                    </figure>
                    <div className="relative z-10 space-y-2">
                      <p className="text-heading-6 text-accent">{item.title}</p>
                      {item.link ? (
                        <p className="text-accent/80">
                          <Link href={item.link} target={item.link.startsWith('http') ? '_blank' : undefined}>
                            {item.content}
                          </Link>
                        </p>
                      ) : (
                        <p className="text-accent/70 text-tagline-2">{item.content}</p>
                      )}
                      <p className="text-accent/55 text-tagline-3">{item.subNote}</p>
                      {'qrImage' in item && item.qrImage && (
                        <div className="pt-2">
                          <a
                            href={siteConfig.social.instagram ?? '/contact-us'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block overflow-hidden rounded-xl bg-white p-2 shadow-sm">
                            <Image
                              src={item.qrImage}
                              alt="VelloreMedia Instagram QR Code (@velloremedia.in)"
                              width={120}
                              height={120}
                              className="size-[110px] object-contain"
                            />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </RevealAnimation>
              ))}
            </div>

            <RevealAnimation
              delay={0.3}
              className="dark:bg-background-6 mx-auto w-full max-w-[847px] rounded-4xl bg-white p-6 md:p-8 lg:p-11">
              <Suspense fallback={<div className="py-10 text-center">Loading form...</div>}>
                <ContactForm />
              </Suspense>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
