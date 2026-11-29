import { useState, type FormEvent, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider, useQueryClient } from '@tanstack/react-query';
import { Link, Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import {
  ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Image as ImageIcon,
  Menu, X, Phone, Mail, MapPin, ShieldAlert, LockKeyhole, LoaderCircle,
} from 'lucide-react';
import {
  useHealthCheck, useGetSiteContent, useListServices, useListProjects, useListVacancies,
  useListGalleryImages, useListGalleryVideos, useGetCompanyProfile, useCreateEnquiry,
  useGetAdminDashboard, useListAdminSiteContent, useUpdateSiteContent, useListAdminServices,
  useCreateService, useUpdateService, useDeleteService, useListEnquiries, useUpdateEnquiry,
  useDeleteEnquiry, useListAdminProjects, useCreateProject, useUpdateProject, useDeleteProject,
  useListAdminVacancies, useCreateVacancy, useUpdateVacancy, useDeleteVacancy,
  useListAdminGalleryImages, useCreateGalleryImage, useDeleteGalleryImage,
  useListAdminGalleryVideos, useCreateGalleryVideo, useUpdateGalleryVideo, useDeleteGalleryVideo,
  useUpdateCompanyProfile, useRequestUploadUrl,
  getGetSiteContentQueryKey, getListServicesQueryKey, getListProjectsQueryKey,
  getListVacanciesQueryKey, getListGalleryImagesQueryKey, getListGalleryVideosQueryKey,
  getGetCompanyProfileQueryKey, getGetAdminDashboardQueryKey, getListAdminSiteContentQueryKey,
  getListAdminServicesQueryKey, getListEnquiriesQueryKey, getListAdminProjectsQueryKey,
  getListAdminVacanciesQueryKey, getListAdminGalleryImagesQueryKey, getListAdminGalleryVideosQueryKey,
} from '@workspace/api-client-react';
import type { EnquiryInput, Project, Service, Vacancy } from '@workspace/api-client-react';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();
const navItems = [
  ['Home', '/'], ['About', '/about/'], ['Management', '/management/'], ['Services', '/services/'],
  ['Careers', '/careers/'], ['Our Work', '/our-work/'], ['Our Gallery', '/our-gallery/'], ['Contact Us', '/contact/'],
];
const SERVICE_TITLES = [
  'Expert Road Construction', 'Reliable Road Maintenance', 'Precision Road Marking',
  'Specialized Sandblasting', 'Efficient Traffic Accommodation', 'Innovative Concrete and Steel Structures',
];

function MissingAsset({ label }: { label: string }) {
  return <div className="missing-asset" role="img" aria-label={`Missing original asset: ${label}`} data-testid="missing-asset">
    <ImageIcon size={25} strokeWidth={1.4} /><strong>Original asset unavailable</strong><span>{label} — awaiting company source file</span>
  </div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  return <header>
    <div className="topbar"><div className="site-width topbar-inner">
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
        <a href="tel:+27761303939" className="flex items-center gap-2 text-white no-underline"><Phone size={14} /> +27 76 130 3939</a>
        <a href="mailto:info@tautlou.co.za" className="flex items-center gap-2 text-white no-underline"><Mail size={14} /> info@tautlou.co.za</a>
      </div>
      <div className="flex items-center gap-2" aria-label="Social media links">
        <span className="social-dot" aria-label="Facebook social icon; company destination not recovered" title="Company social link awaiting original URL">f</span>
        <span className="social-dot" aria-label="LinkedIn social icon; company destination not recovered" title="Company social link awaiting original URL">in</span>
      </div>
    </div></div>
    <nav className="main-nav" aria-label="Main navigation">
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-expanded={open} data-testid="button-mobile-navigation">
        <span>Navigation</span>{open ? <X size={19} /> : <Menu size={19} />}
      </button>
      <div className={`site-width nav-inner ${open ? 'open' : ''}`}>
        {navItems.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className={`nav-link ${location === href || (href !== '/' && location === href.slice(0, -1)) ? 'active' : ''}`} data-testid={`link-nav-${label.toLowerCase().replaceAll(' ', '-')}`}>{label}</Link>)}
      </div>
    </nav>
  </header>;
}

function Footer() {
  return <footer className="footer">
    <div className="site-width">
      <div className="footer-grid">
        <div><div className="text-2xl font-bold tracking-wide">TauTlou Group</div><p className="max-w-sm leading-7 text-blue-100">Engineered and Refined Services, When You Need It Most.</p></div>
        <div><h3 className="mb-4 text-lg font-bold">Contact</h3><p><a href="tel:+27761303939">+27 76 130 3939</a></p><p><a href="tel:+27763941028">+27 76 394 1028</a></p><p><a href="mailto:info@tautlou.co.za">info@tautlou.co.za</a></p></div>
        <div><h3 className="mb-4 text-lg font-bold">Navigate</h3><div className="grid grid-cols-2 gap-y-2 text-sm">{navItems.slice(1).map(([name, href]) => <Link href={href} key={href}>{name}</Link>)}</div></div>
      </div>
      <div className="footer-bottom flex flex-wrap justify-between gap-3"><span>TauTlou Group (Pty) Ltd</span><span>25 La Bella Complex, Witkoppie Crescent Street, Vaalpark, Sasolburg, 1947.</span></div>
    </div>
  </footer>;
}

function Shell({ children }: { children: ReactNode }) {
  return <><Header />{children}<Footer /></>;
}

function PageHeading({ eyebrow = 'TauTlou Group', title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return <section className="page-heading"><div className="site-width"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{children}</div></section>;
}

function Hero() {
  return <section className="hero">
    <div className="hero-content">
      <div className="brand-mark" aria-label="TauTlou Group">TauTlou Group</div>
      <div className="brand-tagline">Engineered and Refined Services, When You Need It Most.</div>
      <div className="mt-3 text-xs font-semibold uppercase tracking-[.12em] text-slate-500">Original company logo file not yet supplied</div>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link className="action action-yellow" href="/about/">Discover TauTlou <ArrowRight size={16} /></Link>
        <Link className="action outline-action" href="/contact/">Contact Us</Link>
      </div>
    </div>
  </section>;
}

function Home() {
  const siteContent = useGetSiteContent();
  const health = useHealthCheck();
  const content = siteContent.data ?? [];
  const copy = (key: string, fallback: string) => content.find((item) => item.key === key)?.value || fallback;
  return <Shell>
    <Hero />
    <section className="section"><div className="site-width split">
      <div><div className="eyebrow">Welcome</div><h1 className="section-title">{copy('home.welcome.title', 'Welcome to the TauTlou Group')}</h1>
        <p className="section-copy">{copy('home.welcome.body', 'Company introduction and overview copy will appear here when the original site content is recovered.')}</p>
        <p className="section-copy mt-4">{copy('home.overview.body', 'TauTlou Group company overview content is currently awaiting recovery from the original company source.')}</p>
        <Link className="action mt-5" href="/about/">About TauTlou <ArrowRight size={16} /></Link>
      </div><MissingAsset label="Homepage company photography / hero background" />
    </div></section>
    <section className="section bg-[#eeeee8]"><div className="site-width">
      <div className="eyebrow">Our approach</div><h2 className="section-title">Why Choose Us</h2>
      <div className="cards-grid mt-7">
        {['Communication', 'Expertise', 'Commitment'].map((item) => <article className="info-card" key={item}><h3>{item}</h3><p className="leading-7 text-slate-600">{copy(`home.why.${item.toLowerCase()}`, `Original ${item.toLowerCase()} section copy is awaiting recovery.`)}</p></article>)}
      </div>
    </div></section>
    <section className="section"><div className="site-width split"><MissingAsset label="Original services / company image" /><div><div className="eyebrow">What we do</div><h2 className="section-title">Find Out How We Can Be of Assistance</h2><p className="section-copy">{copy('home.services.intro', 'Explore the services provided by TauTlou Group.')}</p><Link href="/services/" className="action mt-5">View Services <ArrowRight size={16} /></Link></div></div></section>
    <section className="strip"><div className="site-width flex flex-wrap items-center justify-between gap-6"><div><h2>Reach Out Now</h2><p className="m-0 text-blue-100">Speak with TauTlou Group about your enquiry.</p></div><Link href="/contact/" className="action action-yellow">Contact Us <ArrowRight size={16} /></Link></div></section>
    {health.isError && <span className="sr-only" data-testid="status-service-unavailable">Website service status unavailable</span>}
  </Shell>;
}

function About() {
  const query = useGetSiteContent();
  const content = query.data ?? [];
  const section = (key: string, fallback: string) => content.find((row) => row.key === key)?.value || fallback;
  return <Shell><PageHeading title="About Us" /><section className="section"><div className="site-width">
    <div className="split"><div><div className="eyebrow">About TauTlou Group</div><h2 className="section-title">About TauTlou Group</h2><p className="section-copy">{section('about.introduction', 'The original About TauTlou Group copy is awaiting recovery from the company source files.')}</p>
      <p className="section-copy mt-4">{section('about.history', 'The company was established in 2015. Further company history and registration details are awaiting confirmation from original records.')}</p></div><MissingAsset label="Original About Us company photograph" /></div>
    <div className="cards-grid mt-14">
      {['Vision', 'Mission', 'Values'].map((name) => <article className="info-card" key={name}><h3>{name}</h3><p className="leading-7 text-slate-600">{section(`about.${name.toLowerCase()}`, `Original ${name.toLowerCase()} wording is awaiting recovery.`)}</p></article>)}
    </div>
    <div className="mt-14"><div className="eyebrow">Our values</div><h2 className="section-title">Commitment in every detail</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">{['Customer-centricity', 'Integrity', 'Innovation', 'Quality', 'Safety', 'Empowerment'].map((x) => <div className="border-l-[3px] border-[#f2ca35] bg-white px-5 py-4 font-semibold text-[#204b91]" key={x}>{x}</div>)}</div>
    </div>
    <div className="notice-box mt-10">Company registration, B-BBEE, ownership, safety pledge and quality pledge documents and wording are not available in the supplied source set. No certifications or registration details are assumed.</div>
    <div className="mt-8 flex flex-wrap gap-3"><Link href="/management/" className="action">Management</Link><Link href="/services/" className="action outline-action">Services</Link></div>
  </div></section></Shell>;
}

function Management() {
  return <Shell><PageHeading title="Management" /><section className="section"><div className="site-width">
    <div className="eyebrow">Leadership</div><h2 className="section-title">Management</h2>
    <div className="grid gap-9 md:grid-cols-2">
      {['Gillian Machethe', 'Timothy Machethe'].map((name) => <article className="split !grid-cols-1 gap-5 md:!grid-cols-[.8fr_1.2fr]" key={name}><MissingAsset label={`${name} original management portrait`} /><div><div className="eyebrow">Director</div><h3 className="mb-3 mt-2 text-2xl font-bold text-[#204b91]">{name}</h3><p className="leading-7 text-slate-600">Original biography, qualifications and professional background are not present in the recovered source material.</p></div></article>)}
    </div>
    <div className="mt-14"><div className="eyebrow">People</div><h2 className="section-title">Key Personnel</h2><div className="notice-box">Key personnel names, roles and photographs are awaiting the original company materials.</div></div>
    <Link href="/services/" className="action mt-8">Explore our services <ArrowRight size={16} /></Link>
  </div></section></Shell>;
}

function Services() {
  const query = useListServices();
  const items = (query.data ?? []).filter((x) => x.isPublished);
  const entries = items.length ? items : SERVICE_TITLES.map((title, i) => ({ id: -(i + 1), title, description: '', imageUrl: null, sortOrder: i, isPublished: true }));
  return <Shell><PageHeading title="Services" /><section className="section"><div className="site-width">
    <div className="max-w-3xl"><div className="eyebrow">TauTlou Group</div><h2 className="section-title">Our Services</h2><p className="section-copy">The service list is presented from published website content. Original introductory copy and service descriptions will be shown once recovered.</p></div>
    {query.isLoading ? <LoadingRows /> : query.isError ? <ErrorNotice retry={() => void query.refetch()} /> : <div className="service-grid mt-9">{entries.map((item) => <article className="service-card" key={item.id}><MissingAsset label={`${item.title} original service photograph`} /><div className="service-body"><h3>{item.title}</h3><p className="m-0 leading-7 text-slate-600">{item.description || 'Original service description awaiting recovery.'}</p></div></article>)}</div>}
  </div></section><section className="strip"><div className="site-width flex flex-wrap items-center justify-between gap-5"><div><h2>Interested in our services?</h2><p className="m-0 text-blue-100">Contact TauTlou Group to get in touch.</p></div><Link href="/contact/" className="action action-yellow">Contact Us <ArrowRight size={16} /></Link></div></section></Shell>;
}

function LoadingRows() { return <div className="mt-8 grid gap-5 md:grid-cols-2" aria-label="Loading content">{[1, 2, 3, 4].map((n) => <div className="h-48 animate-pulse bg-slate-200" key={n} />)}</div>; }
function ErrorNotice({ retry }: { retry: () => void }) { return <div className="notice-box mt-7 flex flex-wrap items-center justify-between gap-3"><span>We could not load this content just now.</span><button className="action" onClick={retry}>Try again</button></div>; }
function Pager({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (n: number) => void }) {
  if (totalPages < 2) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return <nav className="pagination" aria-label="Pagination"><button onClick={() => onChange(page - 1)} disabled={page <= 1} aria-label="Previous page"><ChevronLeft size={17} /></button>{pages.map((n) => <button key={n} aria-current={page === n ? 'page' : undefined} onClick={() => onChange(n)} data-testid={`button-page-${n}`}>{n}</button>)}<button onClick={() => onChange(page + 1)} disabled={page >= totalPages} aria-label="Next page"><ChevronRight size={17} /></button></nav>;
}

function Careers() {
  const [page, setPage] = useState(1);
  const params = { page, pageSize: 6 };
  const query = useListVacancies(params);
  const items = query.data?.items ?? [];
  return <Shell><PageHeading title="Careers" /><section className="section"><div className="site-width">
    <div className="split"><div><div className="eyebrow">Work with us</div><h2 className="section-title">Careers at TauTlou Group</h2><p className="section-copy">Original careers introduction, employment philosophy and employee development information are awaiting recovery from the company source files.</p></div><MissingAsset label="Original careers / team photograph" /></div>
    <div className="mt-14"><div className="eyebrow">Opportunities</div><h2 className="section-title">Advertised Vacancies</h2>
      {query.isLoading ? <LoadingRows /> : query.isError ? <ErrorNotice retry={() => void query.refetch()} /> : items.length ? <div className="cards-grid mt-7">{items.map((vacancy) => <article className="info-card" key={vacancy.id} data-testid={`card-vacancy-${vacancy.id}`}>
        {vacancy.posterUrl ? <img src={vacancy.posterUrl} alt={`${vacancy.title} vacancy poster`} loading="lazy" className="mb-4 max-h-72 w-full object-contain" /> : <MissingAsset label={`${vacancy.title} original vacancy poster`} />}
        <h3>{vacancy.title}</h3>{vacancy.description && <p className="leading-7 text-slate-600">{vacancy.description}</p>}
        {vacancy.closingDate && <p className="text-sm text-slate-500">Closing date: {new Date(vacancy.closingDate).toLocaleDateString()}</p>}
      </article>)}</div> : <div className="notice-box mt-7">There are no published vacancy advertisements on this page.</div>}
      {query.data?.pageInfo && <Pager page={page} totalPages={query.data.pageInfo.totalPages} onChange={setPage} />}
    </div><div className="mt-12"><Link href="/our-work/" className="action outline-action">Explore Our Projects <ArrowRight size={16} /></Link></div>
  </div></section></Shell>;
}

function OurWork() {
  const [page, setPage] = useState(1);
  const query = useListProjects({ page, pageSize: 9 });
  const items = query.data?.items ?? [];
  return <Shell><PageHeading title="Our Work" /><section className="section"><div className="site-width">
    <div className="max-w-3xl"><div className="eyebrow">Projects</div><h2 className="section-title">Our Work</h2><p className="section-copy">Published projects and the available project details.</p></div>
    {query.isLoading ? <LoadingRows /> : query.isError ? <ErrorNotice retry={() => void query.refetch()} /> : items.length ? <div className="cards-grid mt-8">{items.map((project) => <article className="info-card !p-0" key={project.id} data-testid={`card-project-${project.id}`}>
      {project.imageUrl ? <img className="h-48 w-full object-cover" src={project.imageUrl} alt={project.projectName} loading="lazy" /> : <MissingAsset label={`${project.projectName} project photograph`} />}
      <div className="p-6"><div className="eyebrow">{project.municipality}</div><h3 className="mt-2">{project.projectName}</h3><dl className="space-y-2 text-sm leading-6 text-slate-600"><div><dt className="inline font-bold">Client: </dt><dd className="inline">{project.client}</dd></div><div><dt className="inline font-bold">Involvement: </dt><dd className="inline">{project.involvement}</dd></div><div><dt className="inline font-bold">Location: </dt><dd className="inline">{project.location}</dd></div>{project.contactPerson && <div><dt className="inline font-bold">Contact person: </dt><dd className="inline">{project.contactPerson}</dd></div>}</dl></div>
    </article>)}</div> : <div className="notice-box mt-7">Project information will appear here when published project records are available.</div>}
    {query.data?.pageInfo && <Pager page={page} totalPages={query.data.pageInfo.totalPages} onChange={setPage} />}
  </div></section></Shell>;
}

function Gallery() {
  const [page, setPage] = useState(1);
  const [lightbox, setLightbox] = useState<{ title: string; src: string | null } | null>(null);
  const params = { page, pageSize: 9 };
  const images = useListGalleryImages(params);
  const videos = useListGalleryVideos();
  const profile = useGetCompanyProfile();
  const galleryItems = images.data?.items ?? [];
  const videosItems = videos.data ?? [];
  return <Shell><PageHeading title="Our Gallery" /><section className="section"><div className="site-width">
    <section aria-labelledby="profile-title"><div className="eyebrow">Company profile</div><h2 className="section-title" id="profile-title">Company Profile</h2>
      {profile.isLoading ? <div className="h-36 animate-pulse bg-slate-200" /> : profile.isError ? <ErrorNotice retry={() => void profile.refetch()} /> : profile.data?.documentUrl ? <div className="overflow-hidden border border-slate-300 bg-white"><iframe title="TauTlou Group company profile PDF" src={profile.data.documentUrl} className="h-[68vh] min-h-[440px] w-full" /><div className="p-3 text-right"><a className="action outline-action" href={profile.data.documentUrl} target="_blank" rel="noreferrer">Open PDF <ExternalLink size={15} /></a></div></div> : <div className="notice-box">The original company profile PDF has not yet been supplied.</div>}
    </section>
    <section className="mt-16" aria-labelledby="picture-title"><div className="eyebrow">Photographs</div><h2 className="section-title" id="picture-title">Picture Gallery</h2>
      {images.isLoading ? <LoadingRows /> : images.isError ? <ErrorNotice retry={() => void images.refetch()} /> : galleryItems.length ? <div className="gallery-grid">{galleryItems.map((image) => <button className="gallery-tile" key={image.id} onClick={() => setLightbox({ title: image.title, src: image.imageUrl })} aria-label={`Open image: ${image.title}`} data-testid={`button-gallery-image-${image.id}`}>
        {image.imageUrl ? <img className="h-[210px] w-full object-cover" src={image.imageUrl} alt={image.altText || image.title} loading="lazy" /> : <MissingAsset label={`${image.title} original gallery photograph`} />}<span>{image.title}</span>
      </button>)}</div> : <div className="notice-box">Original gallery photographs are not available yet. Add the original media files to populate this gallery.</div>}
      {images.data?.pageInfo && <Pager page={page} totalPages={images.data.pageInfo.totalPages} onChange={setPage} />}
    </section>
    <section className="mt-16" aria-labelledby="video-title"><div className="eyebrow">Moving image</div><h2 className="section-title" id="video-title">Video Gallery</h2>
      {videos.isLoading ? <LoadingRows /> : videos.isError ? <ErrorNotice retry={() => void videos.refetch()} /> : videosItems.length ? <div className="cards-grid">{videosItems.filter((v) => v.isPublished).map((video) => <article className="info-card" key={video.id}>
        {video.videoUrl ? <video className="video-frame" src={video.videoUrl} poster={video.thumbnailUrl || undefined} controls preload="metadata" aria-label={video.title} /> : <MissingAsset label={`${video.title} original video file`} />}
        <h3 className="mt-4">{video.title}</h3>{video.description && <p className="leading-7 text-slate-600">{video.description}</p>}
      </article>)}</div> : <div className="notice-box">Original video files have not yet been supplied.</div>}
    </section>
  </div></section>
  {lightbox && <div className="lightbox" role="dialog" aria-modal="true" aria-label={lightbox.title} onClick={() => setLightbox(null)}><button onClick={() => setLightbox(null)} aria-label="Close image viewer"><X /></button><div className="lightbox-content" onClick={(e) => e.stopPropagation()}>{lightbox.src ? <img className="max-h-[78vh] max-w-full object-contain" src={lightbox.src} alt={lightbox.title} /> : <MissingAsset label={`${lightbox.title} original gallery photograph`} />}<p>{lightbox.title}</p></div></div>}
  </Shell>;
}

function Contact() {
  const createEnquiry = useCreateEnquiry();
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSuccess(null); setError(null);
    const form = new FormData(event.currentTarget);
    const val = (key: string) => String(form.get(key) ?? '').trim();
    const payload: EnquiryInput = {
      fullName: val('fullName'), contactNumber: val('contactNumber'), email: val('email'),
      subject: val('subject'), message: val('message'),
      idempotencyKey: globalThis.crypto?.randomUUID?.() ?? `enquiry-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      website: val('website'),
    };
    try {
      const result = await createEnquiry.mutateAsync({ data: payload });
      setSuccess(result.emailNotificationConfigured ? 'Your enquiry has been saved. Email forwarding status is configured by the company.' : 'Your enquiry has been saved. Email forwarding is not configured; for a direct reply, email info@tautlou.co.za.');
      event.currentTarget.reset();
    } catch {
      setError('We could not save your enquiry. Please try again or contact us directly by email.');
    }
  }
  return <Shell><PageHeading title="Contact Us" /><section className="section"><div className="site-width">
    <div className="split"><div><div className="eyebrow">Get in touch</div><h2 className="section-title">Ready to Get Started?</h2><p className="section-copy">Send TauTlou Group an enquiry using the form, or contact us directly.</p>
      <div className="mt-7 space-y-5">
        <div className="flex gap-3"><Phone className="mt-1 text-[#204b91]" /><div><b>Telephone</b><div><a href="tel:+27761303939">+27 76 130 3939</a></div><div><a href="tel:+27763941028">+27 76 394 1028</a></div></div></div>
        <div className="flex gap-3"><Mail className="mt-1 text-[#204b91]" /><div><b>Email</b><div><a href="mailto:info@tautlou.co.za">info@tautlou.co.za</a></div></div></div>
        <div className="flex gap-3"><MapPin className="mt-1 text-[#204b91]" /><div><b>Head Office</b><address className="not-italic leading-6 text-slate-600">25 La Bella Complex,<br />Witkoppie Crescent Street,<br />Vaalpark, Sasolburg, 1947.</address></div></div>
      </div>
    </div><MissingAsset label="Original contact page company photograph" /></div>
    <div className="mt-14 grid gap-10 md:grid-cols-[.75fr_1.25fr]">
      <div><div className="eyebrow">Enquiries</div><h2 className="section-title">Send a message</h2><p className="leading-7 text-slate-600">Messages are saved securely as enquiries. Email forwarding is not configured.</p></div>
      <form className="bg-white p-6 shadow-sm md:p-8" onSubmit={submit} data-testid="form-contact">
        <div className="form-grid">
          <div className="form-row"><label className="field-label" htmlFor="fullName">Full name *</label><input className="field" id="fullName" name="fullName" minLength={2} maxLength={160} required autoComplete="name" data-testid="input-full-name" /></div>
          <div className="form-row"><label className="field-label" htmlFor="contactNumber">Contact number *</label><input className="field" id="contactNumber" name="contactNumber" type="tel" minLength={7} maxLength={40} required autoComplete="tel" pattern="[+0-9() .-]{7,40}" data-testid="input-contact-number" /></div>
        </div>
        <div className="form-grid">
          <div className="form-row"><label className="field-label" htmlFor="email">Email address *</label><input className="field" id="email" name="email" type="email" maxLength={254} required autoComplete="email" data-testid="input-email" /></div>
          <div className="form-row"><label className="field-label" htmlFor="subject">Subject *</label><input className="field" id="subject" name="subject" minLength={2} maxLength={200} required data-testid="input-subject" /></div>
        </div>
        <div className="form-row"><label className="field-label" htmlFor="message">Message *</label><textarea className="field min-h-36" id="message" name="message" minLength={10} maxLength={10000} required data-testid="input-message" /></div>
        <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
        {success && <div className="form-message" role="status" data-testid="status-enquiry-saved">{success} <a href="mailto:info@tautlou.co.za" className="font-bold underline">Email us directly</a>.</div>}
        {error && <div className="form-message form-error" role="alert">{error}</div>}
        <button className="action" type="submit" disabled={createEnquiry.isPending} data-testid="button-submit-enquiry">{createEnquiry.isPending ? 'Saving…' : 'Submit Enquiry'} {createEnquiry.isPending ? <LoaderCircle size={16} className="animate-spin" /> : <ArrowRight size={16} />}</button>
      </form>
    </div>
  </div></section></Shell>;
}

function SignInRoute() {
  return <main className="flex min-h-[100dvh] items-center justify-center px-5 py-12"><div className="w-full max-w-md bg-white p-8 shadow-sm">
    <div className="eyebrow">TauTlou Group</div><h1 className="mt-2 text-3xl font-bold text-[#173f80]">Administrator sign in</h1>
    <p className="mt-4 leading-7 text-slate-600">Sign-in is managed by the site's Clerk authentication configuration. Continue to the configured Clerk sign-in route to authenticate.</p>
    <a href="/sign-in" className="action mt-5">Continue to sign in <LockKeyhole size={16} /></a>
    <p className="mt-6 text-sm text-slate-500">Public website pages remain available without signing in.</p><Link href="/" className="mt-4 inline-block font-bold text-[#204b91]">Return to home</Link>
  </div></main>;
}

type AdminTab = 'Overview' | 'Enquiries' | 'Projects' | 'Services' | 'Vacancies' | 'Gallery images' | 'Gallery videos' | 'Site content' | 'Company profile';

function AdminPage() {
  const [tab, setTab] = useState<AdminTab>('Overview');
  const [access, setAccess] = useState<'checking' | 'allowed' | 'denied' | 'signed-out'>('checking');
  const dashboard = useGetAdminDashboard({ query: { queryKey: getGetAdminDashboardQueryKey(), retry: false } });
  const adminContent = useListAdminSiteContent();
  const adminServices = useListAdminServices();
  const adminProjects = useListAdminProjects();
  const adminVacancies = useListAdminVacancies();
  const adminImages = useListAdminGalleryImages();
  const adminVideos = useListAdminGalleryVideos();
  const enquiries = useListEnquiries({ page: 1, pageSize: 30 });
  const profile = useGetCompanyProfile();
  const updateContent = useUpdateSiteContent();
  const updateService = useUpdateService();
  const deleteService = useDeleteService();
  const createService = useCreateService();
  const updateEnquiry = useUpdateEnquiry();
  const deleteEnquiry = useDeleteEnquiry();
  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();
  const createVacancy = useCreateVacancy();
  const updateVacancy = useUpdateVacancy();
  const deleteVacancy = useDeleteVacancy();
  const createImage = useCreateGalleryImage();
  const deleteImage = useDeleteGalleryImage();
  const createVideo = useCreateGalleryVideo();
  const updateVideo = useUpdateGalleryVideo();
  const deleteVideo = useDeleteGalleryVideo();
  const updateProfile = useUpdateCompanyProfile();
  const requestUpload = useRequestUploadUrl();
  const qc = useQueryClient();
  const [saveError, setSaveError] = useState('');

  if (dashboard.isSuccess && access === 'checking') setAccess('allowed');
  if (dashboard.isError && access === 'checking') {
    const message = String(dashboard.error ?? '').toLowerCase();
    setAccess(message.includes('403') || message.includes('forbidden') ? 'denied' : 'signed-out');
  }

  async function invalidate(...keys: (readonly unknown[])[]) {
    await Promise.all(keys.map((queryKey) => qc.invalidateQueries({ queryKey })));
    await qc.invalidateQueries({ queryKey: getGetAdminDashboardQueryKey() });
  }
  function promptText(label: string, current = '') { const val = window.prompt(label, current); return val === null ? null : val.trim(); }
  async function addEntity() {
    try {
      if (tab === 'Services') {
        const title = promptText('Service title'); if (!title) return;
        const description = promptText('Description') ?? ''; await createService.mutateAsync({ data: { title, description, isPublished: false } });
        await invalidate(getListAdminServicesQueryKey(), getListServicesQueryKey());
      } else if (tab === 'Projects') {
        const municipality = promptText('Municipality'); if (!municipality) return;
        const projectName = promptText('Project name'); if (!projectName) return;
        const client = promptText('Client') ?? ''; const involvement = promptText('Involvement') ?? ''; const location = promptText('Location') ?? '';
        await createProject.mutateAsync({ data: { municipality, projectName, client, involvement, location, isPublished: false } });
        await invalidate(getListAdminProjectsQueryKey(), getListProjectsQueryKey());
      } else if (tab === 'Vacancies') {
        const title = promptText('Vacancy title'); if (!title) return;
        await createVacancy.mutateAsync({ data: { title, isPublished: false } });
        await invalidate(getListAdminVacanciesQueryKey(), getListVacanciesQueryKey());
      } else if (tab === 'Gallery images') {
        const title = promptText('Image title'); if (!title) return;
        const altText = promptText('Image alt text') ?? title;
        await createImage.mutateAsync({ data: { title, altText, isPublished: false } });
        await invalidate(getListAdminGalleryImagesQueryKey(), getListGalleryImagesQueryKey());
      } else if (tab === 'Gallery videos') {
        const title = promptText('Video title'); if (!title) return;
        await createVideo.mutateAsync({ data: { title, isPublished: false } });
        await invalidate(getListAdminGalleryVideosQueryKey(), getListGalleryVideosQueryKey());
      }
    } catch { setSaveError('The change could not be saved. Check access and try again.'); }
  }
  async function removeEntity(id: number, kind: AdminTab) {
    if (!window.confirm('Delete this item? This cannot be undone.')) return;
    try {
      if (kind === 'Services') { await deleteService.mutateAsync({ id }); await invalidate(getListAdminServicesQueryKey(), getListServicesQueryKey()); }
      if (kind === 'Projects') { await deleteProject.mutateAsync({ id }); await invalidate(getListAdminProjectsQueryKey(), getListProjectsQueryKey()); }
      if (kind === 'Vacancies') { await deleteVacancy.mutateAsync({ id }); await invalidate(getListAdminVacanciesQueryKey(), getListVacanciesQueryKey()); }
      if (kind === 'Gallery images') { await deleteImage.mutateAsync({ id }); await invalidate(getListAdminGalleryImagesQueryKey(), getListGalleryImagesQueryKey()); }
      if (kind === 'Gallery videos') { await deleteVideo.mutateAsync({ id }); await invalidate(getListAdminGalleryVideosQueryKey(), getListGalleryVideosQueryKey()); }
      if (kind === 'Enquiries') { await deleteEnquiry.mutateAsync({ id }); await invalidate(getListEnquiriesQueryKey({ page: 1, pageSize: 30 })); }
    } catch { setSaveError('Could not delete this item. Verify administrator access and retry.'); }
  }
  async function editService(item: Service) {
    const title = promptText('Service title', item.title); if (!title) return;
    const description = promptText('Description', item.description); if (description === null) return;
    try { await updateService.mutateAsync({ id: item.id, data: { title, description } }); await invalidate(getListAdminServicesQueryKey(), getListServicesQueryKey()); } catch { setSaveError('Could not update service.'); }
  }
  async function editProject(item: Project) {
    const name = promptText('Project name', item.projectName); if (!name) return;
    try { await updateProject.mutateAsync({ id: item.id, data: { projectName: name } }); await invalidate(getListAdminProjectsQueryKey(), getListProjectsQueryKey()); } catch { setSaveError('Could not update project.'); }
  }
  async function editVacancy(item: Vacancy) {
    const title = promptText('Vacancy title', item.title); if (!title) return;
    try { await updateVacancy.mutateAsync({ id: item.id, data: { title } }); await invalidate(getListAdminVacanciesQueryKey(), getListVacanciesQueryKey()); } catch { setSaveError('Could not update vacancy.'); }
  }
  async function editVideo(id: number, titleValue: string) {
    const title = promptText('Video title', titleValue); if (!title) return;
    try { await updateVideo.mutateAsync({ id, data: { title } }); await invalidate(getListAdminGalleryVideosQueryKey(), getListGalleryVideosQueryKey()); } catch { setSaveError('Could not update video.'); }
  }
  async function markRead(id: number, status: 'read' | 'unread') {
    try { await updateEnquiry.mutateAsync({ id, data: { status } }); await invalidate(getListEnquiriesQueryKey({ page: 1, pageSize: 30 })); } catch { setSaveError('Could not update enquiry status.'); }
  }
  async function changeContent(key: string, value: string) {
    const updated = prompt(`Edit website copy: ${key}`, value); if (updated === null) return;
    try { await updateContent.mutateAsync({ key, data: { value: updated } }); await invalidate(getListAdminSiteContentQueryKey(), getGetSiteContentQueryKey()); } catch { setSaveError('Could not update site content.'); }
  }
  async function uploadProfile(file: File | undefined) {
    if (!file) return;
    try {
      const result = await requestUpload.mutateAsync({ data: { name: file.name, size: file.size, contentType: 'application/pdf' } });
      const response = await fetch(result.uploadURL, { method: 'PUT', headers: { 'Content-Type': 'application/pdf' }, body: file });
      if (!response.ok) throw new Error('Upload failed');
      const documentUrl = `/api/storage${result.objectPath}`;
      await updateProfile.mutateAsync({ data: { documentUrl, fileName: file.name } });
      await invalidate(getGetCompanyProfileQueryKey());
      setSaveError('');
    } catch { setSaveError('The PDF could not be uploaded. Confirm administrator access and try again.'); }
  }

  if (access === 'checking') return <div className="flex min-h-[65vh] items-center justify-center"><div className="notice-box">Checking administrator access…</div></div>;
  if (access !== 'allowed') return <main className="flex min-h-[100dvh] items-center justify-center px-5 py-12"><div className="w-full max-w-lg bg-white p-8 shadow-sm">
    <div className="mb-5 flex h-12 w-12 items-center justify-center bg-[#f6edc9] text-[#204b91]"><ShieldAlert /></div>
    <div className="eyebrow">Protected area</div><h1 className="mt-2 text-3xl font-bold text-[#173f80]">{access === 'denied' ? 'Access denied' : 'Administrator sign-in required'}</h1>
    <p className="mt-4 leading-7 text-slate-600">{access === 'denied' ? 'Your signed-in account does not have the server-assigned administrator role. Contact the site administrator if you believe this is an error.' : 'Sign in with Clerk to continue. The server protects this dashboard and verifies administrator access.'}</p>
    {access === 'signed-out' && <Link href="/sign-in" className="action mt-5">Sign in <LockKeyhole size={16} /></Link>}
    <Link href="/" className="mt-5 block font-semibold text-[#204b91]">Return to public website</Link>
  </div></main>;

  const titles: AdminTab[] = ['Overview', 'Enquiries', 'Projects', 'Services', 'Vacancies', 'Gallery images', 'Gallery videos', 'Site content', 'Company profile'];
  const sections = (list: { id: number; title: string; published?: boolean }[], kind: AdminTab, extra?: (id: number, title: string) => ReactNode) => <div className="table-wrap mt-5"><table className="data-table"><thead><tr><th>Title</th><th>Status</th><th>Actions</th></tr></thead><tbody>{list.map((item) => <tr key={item.id}><td>{item.title}</td><td>{item.published ? 'Published' : 'Draft'}</td><td className="whitespace-nowrap">{extra?.(item.id, item.title)}<button className="ml-2 font-bold text-red-700 underline" onClick={() => void removeEntity(item.id, kind)}>Delete</button></td></tr>)}</tbody></table></div>;
  return <><Header /><div className="admin-layout">
    <aside className="admin-aside"><div className="mb-4 px-3 text-xs font-bold uppercase tracking-[.16em] text-blue-200">Site administration</div>{titles.map((name) => <button className={tab === name ? 'selected' : ''} onClick={() => { setTab(name); setSaveError(''); }} key={name}>{name}</button>)}</aside>
    <main className="admin-main"><div className="mb-8 flex flex-wrap items-end justify-between gap-3"><div><div className="eyebrow">TauTlou Group</div><h1 className="m-0 text-3xl font-bold text-[#173f80]">{tab}</h1></div><a href="/sign-in" className="text-sm font-semibold text-[#204b91]">Clerk sign in / account</a></div>
      {saveError && <div className="form-message form-error mb-5" role="alert">{saveError}</div>}
      {dashboard.isLoading ? <LoadingRows /> : dashboard.isError ? <ErrorNotice retry={() => void dashboard.refetch()} /> : null}
      {tab === 'Overview' && dashboard.data && <><div className="stat-grid">{[
        ['Enquiries', dashboard.data.totalEnquiries], ['Unread enquiries', dashboard.data.unreadEnquiries], ['Projects', dashboard.data.totalProjects], ['Gallery images', dashboard.data.totalGalleryImages], ['Vacancies', dashboard.data.totalVacancies],
      ].map(([label, value]) => <div className="stat-card" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
      <h2 className="mt-10 text-xl font-bold text-[#204b91]">Recent enquiries</h2><div className="table-wrap mt-4"><table className="data-table"><thead><tr><th>Name</th><th>Subject</th><th>Status</th><th>Received</th></tr></thead><tbody>{dashboard.data.recentEnquiries.map((enquiry) => <tr key={enquiry.id}><td>{enquiry.fullName}</td><td>{enquiry.subject}</td><td>{enquiry.status}</td><td>{new Date(enquiry.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table></div></>}
      {tab === 'Enquiries' && <><div className="table-wrap mt-5"><table className="data-table"><thead><tr><th>Name / contact</th><th>Subject & message</th><th>Status</th><th>Actions</th></tr></thead><tbody>{(enquiries.data?.items ?? []).map((e) => <tr key={e.id}><td><b>{e.fullName}</b><br />{e.email}<br />{e.contactNumber}</td><td><b>{e.subject}</b><br />{e.message}</td><td>{e.status}</td><td><button className="font-bold text-[#204b91] underline" onClick={() => void markRead(e.id, e.status === 'read' ? 'unread' : 'read')}>{e.status === 'read' ? 'Mark unread' : 'Mark read'}</button><button className="ml-3 font-bold text-red-700 underline" onClick={() => void removeEntity(e.id, 'Enquiries')}>Delete</button></td></tr>)}</tbody></table></div>{enquiries.isError && <ErrorNotice retry={() => void enquiries.refetch()} />}</>}
      {tab === 'Services' && <>{adminServices.data && sections(adminServices.data.map((x) => ({ id: x.id, title: x.title, published: x.isPublished })), 'Services', (id, title) => <button className="font-bold text-[#204b91] underline" onClick={() => { const item = adminServices.data?.find((x) => x.id === id); if (item) void editService(item); }}>Edit</button>)}<button className="action mt-5" onClick={() => void addEntity()}>Add service</button></>}
      {tab === 'Projects' && <>{adminProjects.data && sections(adminProjects.data.map((x) => ({ id: x.id, title: x.projectName, published: x.isPublished })), 'Projects', (id) => <button className="font-bold text-[#204b91] underline" onClick={() => { const item = adminProjects.data?.find((x) => x.id === id); if (item) void editProject(item); }}>Edit</button>)}<button className="action mt-5" onClick={() => void addEntity()}>Add project</button></>}
      {tab === 'Vacancies' && <>{adminVacancies.data && sections(adminVacancies.data.map((x) => ({ id: x.id, title: x.title, published: x.isPublished })), 'Vacancies', (id) => <button className="font-bold text-[#204b91] underline" onClick={() => { const item = adminVacancies.data?.find((x) => x.id === id); if (item) void editVacancy(item); }}>Edit</button>)}<button className="action mt-5" onClick={() => void addEntity()}>Add vacancy</button></>}
      {tab === 'Gallery images' && <>{adminImages.data && sections(adminImages.data.map((x) => ({ id: x.id, title: x.title, published: x.isPublished })), 'Gallery images')}<button className="action mt-5" onClick={() => void addEntity()}>Add image record</button><p className="text-sm text-slate-500">Image file uploads use the secure upload service when company source assets are supplied.</p></>}
      {tab === 'Gallery videos' && <>{adminVideos.data && sections(adminVideos.data.map((x) => ({ id: x.id, title: x.title, published: x.isPublished })), 'Gallery videos', (id, title) => <button className="font-bold text-[#204b91] underline" onClick={() => void editVideo(id, title)}>Edit</button>)}<button className="action mt-5" onClick={() => void addEntity()}>Add video record</button></>}
      {tab === 'Site content' && <div className="mt-5 space-y-3">{(adminContent.data ?? []).map((item) => <article className="border border-slate-200 bg-white p-4" key={item.key}><div className="flex flex-wrap items-center justify-between gap-3"><div><b className="text-[#204b91]">{item.key}</b><p className="mb-0 mt-1 line-clamp-2 text-sm text-slate-600">{item.value}</p></div><button className="action outline-action" onClick={() => void changeContent(item.key, item.value)}>Edit copy</button></div></article>)}</div>}
      {tab === 'Company profile' && <div className="mt-5 max-w-3xl bg-white p-6"><h2 className="mt-0 text-xl font-bold text-[#204b91]">Company profile PDF</h2>{profile.data?.documentUrl ? <><p>{profile.data.fileName || 'Current company profile'}</p><iframe title="Current profile preview" src={profile.data.documentUrl} className="mb-5 h-[55vh] min-h-[340px] w-full border" /></> : <p className="text-slate-600">No profile document has been uploaded.</p>}<label className="field-label" htmlFor="profile-file">Upload or replace profile (PDF)</label><input id="profile-file" type="file" accept="application/pdf" className="field" onChange={(e) => void uploadProfile(e.currentTarget.files?.[0])} disabled={requestUpload.isPending || updateProfile.isPending} /><p className="mt-3 text-xs text-slate-500">The file is uploaded directly to the presigned storage URL.</p></div>}
    </main>
  </div><Footer /></>;
}

function RouteErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <div key={location}>{children}</div>;
}

function Router() {
  return <RouteErrorBoundary><Switch>
    <Route path="/" component={Home} />
    <Route path="/about/" component={About} /><Route path="/about" component={About} />
    <Route path="/management/" component={Management} /><Route path="/management" component={Management} />
    <Route path="/services/" component={Services} /><Route path="/services" component={Services} />
    <Route path="/careers/" component={Careers} /><Route path="/careers" component={Careers} />
    <Route path="/our-work/" component={OurWork} /><Route path="/our-work" component={OurWork} />
    <Route path="/our-gallery/" component={Gallery} /><Route path="/our-gallery" component={Gallery} />
    <Route path="/contact/" component={Contact} /><Route path="/contact" component={Contact} />
    <Route path="/admin/" component={AdminPage} /><Route path="/admin" component={AdminPage} />
    <Route path="/sign-in" component={SignInRoute} /><Route path="/sign-in/:rest*" component={SignInRoute} />
    <Route path="/sign-up" component={SignInRoute} /><Route path="/sign-up/:rest*" component={SignInRoute} />
    <Route component={NotFound} />
  </Switch></RouteErrorBoundary>;
}

function App() {
  return <QueryClientProvider client={queryClient}><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Router /></WouterRouter></QueryClientProvider>;
}

export default App;
