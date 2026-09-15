import { Calendar, Download, Mail, MapPin } from 'lucide-react';
import { AnimatedPage } from '../components/AnimatedPage';
import { PageContainer } from '../components/PageContainer';
import { PageMeta } from '../components/PageMeta';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { TrackedResumeLink } from '../components/TrackedResumeLink';
import { site } from '../data/site';

export function ContactPage() {
  return (
    <AnimatedPage>
      <PageMeta path="/contact" />
      <PageContainer className="mx-auto max-w-3xl space-y-16 py-20 text-center">
        <section className="contents" aria-labelledby="contact-title">
          <div className="space-y-6">
            <div className="mx-auto mb-8 flex size-20 items-center justify-center rounded-full border border-primary/20 bg-primary/10">
              <Mail aria-hidden="true" className="size-8 text-primary" />
            </div>
            <h1 className="text-5xl font-bold tracking-tighter md:text-7xl" id="contact-title">Let&apos;s Build<br />Something Great</h1>
          </div>
          <div className="flex flex-col justify-center gap-8 border-y border-white/[0.08] py-8 font-medium text-muted-foreground sm:flex-row">
            <div className="flex items-center justify-center gap-2"><MapPin aria-hidden="true" className="size-5 text-primary" />Miami, Florida / Remote</div>
            <div className="flex items-center justify-center gap-2"><Calendar aria-hidden="true" className="size-5 text-primary" />Open to new opportunities</div>
          </div>
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-8 text-left">
            <h2 className="mb-6 text-xl font-semibold tracking-tight">What I&apos;m Open To</h2>
            <div className="mb-6 flex flex-wrap gap-4">
              {['Senior Android Engineering', 'Mobile Platform / SDK', 'Technical Leadership'].map((item) => (
                <div className="rounded-xl border border-white/[0.1] bg-white/[0.03] px-5 py-3 font-medium text-foreground" key={item}>{item}</div>
              ))}
            </div>
            <p className="border-t border-white/[0.08] pt-6 text-sm text-muted-foreground">Also open to short-term specialized consulting for Compose or KMP migrations.</p>
          </div>
          <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
            <a className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-bold text-background transition-transform hover:bg-primary/90 active:scale-95 sm:w-auto" href={`mailto:${site.email}`}>Email Me</a>
            <TrackedResumeLink className="flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.05] px-8 py-4 font-medium text-foreground transition-colors hover:bg-white/[0.1] sm:w-auto" placement="contact"><Download aria-hidden="true" className="size-4" /> Download Resume</TrackedResumeLink>
          </div>
          <div className="flex justify-center gap-4 pt-4">
            <a aria-label="GitHub" className="flex justify-center rounded-full border border-white/[0.1] bg-white/[0.05] p-4 transition-colors hover:bg-white/[0.1] hover:text-primary" href={site.github}><GitHubIcon aria-hidden="true" className="size-6" /></a>
            <a aria-label="LinkedIn" className="flex justify-center rounded-full border border-white/[0.1] bg-white/[0.05] p-4 transition-colors hover:bg-white/[0.1] hover:text-primary" href={site.linkedIn}><LinkedInIcon aria-hidden="true" className="size-6" /></a>
          </div>
        </section>
      </PageContainer>
    </AnimatedPage>
  );
}
