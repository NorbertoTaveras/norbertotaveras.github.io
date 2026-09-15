import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { App } from '../App';
import { ExpertiseGroup } from '../components/ExpertiseGroup';
import { expertise, pageDefinitions } from '../data/site';

const renderRoute = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe('portfolio routing', () => {
  it('does not initialize production tracking on localhost', () => {
    renderRoute('/');

    expect(document.getElementById('google-tag-script')).not.toBeInTheDocument();
    expect(window.gtag).toBeUndefined();
  });

  it.each([
    ['/', /Senior Android Engineer building scalable, polished mobile experiences/i],
    ['/work', /^Work$/i],
    ['/work/professional', /^Professional Work$/i],
    ['/work/personal', /^Personal Projects$/i],
    ['/work/open-source', /^Open Source$/i],
    ['/experience', /^Experience$/i],
    ['/about', /Building Reliable/i],
    ['/lab', /^The Lab$/i],
    ['/contact', /Let's Build/i],
  ])('renders %s', (path, heading) => {
    renderRoute(path);
    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  });

  it('keeps Work active on the Work landing page', () => {
    renderRoute('/work');
    const workLinks = screen.getAllByRole('link', { name: 'Work' });
    expect(workLinks.some((link) => link.getAttribute('aria-current') === 'page')).toBe(true);
  });

  it.each(['/', '/work', '/experience', '/about', '/contact'])('keeps the full navigation on primary page %s', (path) => {
    renderRoute(path);

    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toBeInTheDocument();
    expect(screen.queryByTestId('compact-header')).not.toBeInTheDocument();
  });

  it.each([
    ['/work/professional', 'Professional Work'],
    ['/work/personal', 'Personal Projects'],
    ['/work/open-source', 'Open Source'],
  ])('uses compact navigation without redundant breadcrumbs on subsection %s', (path, title) => {
    renderRoute(path);

    const compactHeader = screen.getByTestId('compact-header');
    expect(within(compactHeader).getByRole('link', { name: 'Norberto Taveras home' })).toBeInTheDocument();
    expect(within(compactHeader).getByRole('link', { name: 'Open resume PDF' })).toHaveAttribute('href', '/resume.pdf');
    expect(screen.queryByRole('navigation', { name: 'Primary navigation' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Open navigation menu' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to Work' })).toHaveAttribute('href', '/work');
    expect(screen.getByRole('link', { name: 'Back to Work' })).toHaveClass('mb-8');
    expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Breadcrumb' })).not.toBeInTheDocument();
  });

  it.each([
    ['/work/coop-live', 'Back to Professional Work', '/work/professional'],
    ['/work/sideapp-01', 'Back to Personal Projects', '/work/personal'],
    ['/work/compose-nav-transitions', 'Back to Open Source', '/work/open-source'],
    ['/lab/future-experiment', 'Back to Lab', '/lab'],
  ])('uses category-aware compact navigation on %s', (path, label, parent) => {
    renderRoute(path);

    const compactHeader = screen.getByTestId('compact-header');
    expect(compactHeader).toBeInTheDocument();
    expect(within(compactHeader).getByRole('link', { name: 'Norberto Taveras home' })).toBeInTheDocument();
    expect(within(compactHeader).getByRole('link', { name: 'Open resume PDF' })).toHaveAttribute('href', '/resume.pdf');
    expect(within(compactHeader).queryByRole('link', { name: label })).not.toBeInTheDocument();
    expect(screen.getByTestId('detail-back-navigation')).toHaveClass('mb-8');
    expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', parent);
    expect(screen.queryByRole('navigation', { name: 'Primary navigation' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Open navigation menu' })).not.toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Social links' })).toBeInTheDocument();
  });

  it('returns a featured case study to the Work page it was opened from', async () => {
    const user = userEvent.setup();
    renderRoute('/work');

    await user.click(screen.getByRole('link', { name: /Co-op Live.*Read Case Study/i }));
    const backLink = screen.getByRole('link', { name: 'Back to Work' });
    expect(backLink).toHaveAttribute('href', '/work');

    await user.click(backLink);
    expect(screen.getByRole('heading', { level: 1, name: 'Work' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument();
  });

  it('renders Co-op Live as a full case study', () => {
    renderRoute('/work/coop-live');

    expect(screen.getByRole('heading', { level: 1, name: 'Co-op Live — Venue Experience Platform' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'The Challenge' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Architecture & Technical Decisions' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Lessons Learned' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View on Google Play' })).toHaveAttribute(
      'href',
      'https://play.google.com/store/apps/details?hl=en_US&id=com.venuetize.cooplive',
    );
  });

  it('renders the Suns, Mercury, and Matchup Center app as a full case study', () => {
    renderRoute('/work/suns-matchup-center');

    expect(screen.getByRole('heading', { level: 1, name: 'Suns • Mercury • Matchup Center — Multi-Mode Fan Platform' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'The Challenge' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Architecture & Technical Decisions' })).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('Experience Modes')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View on Google Play' })).toHaveAttribute(
      'href',
      'https://play.google.com/store/apps/details?hl=en_US&id=com.yinzcam.nba.suns',
    );
  });

  it('shows year-only role ranges on the Experience page', () => {
    renderRoute('/experience');

    expect(screen.getByText('2022 - Present')).toBeInTheDocument();
    expect(screen.getByText('2019 - 2022')).toBeInTheDocument();
    expect(screen.queryByText('Jul. 2022 - Present')).not.toBeInTheDocument();
    expect(screen.queryByText('Aug. 2019 - Jul. 2022')).not.toBeInTheDocument();
  });

  it('uses the supplied NT logo on the About page', () => {
    renderRoute('/about');

    expect(screen.getByRole('img', { name: 'NT monogram logo for Norberto Taveras' })).toHaveAttribute(
      'src',
      '/nt-logo-rounded.png',
    );
    expect(screen.queryByText('Image Placeholder')).not.toBeInTheDocument();
  });

  it('shows the updated About-page infrastructure tooling', () => {
    renderRoute('/about');
    const infrastructureGroup = screen.getByRole('heading', { name: 'Infrastructure & CI/CD' }).parentElement;
    expect(infrastructureGroup).not.toBeNull();

    expect(within(infrastructureGroup!).getByText('Azure DevOps')).toBeInTheDocument();
    expect(within(infrastructureGroup!).getByText('Sonatype Nexus')).toBeInTheDocument();
    expect(within(infrastructureGroup!).getByText('Jenkins')).toBeInTheDocument();
    expect(within(infrastructureGroup!).queryByText('Detekt')).not.toBeInTheDocument();
    expect(within(infrastructureGroup!).queryByText('JUnit')).not.toBeInTheDocument();
    expect(within(infrastructureGroup!).queryByText('Espresso')).not.toBeInTheDocument();
  });

  it('renders Current Interests as the larger Figma-style interest cards', () => {
    renderRoute('/about');
    const section = screen.getByTestId('current-interests-section');
    const list = within(section).getByRole('list');

    expect(within(list).getAllByRole('listitem')).toHaveLength(4);
    expect(within(list).getByText('Kotlin Multiplatform (iOS & Web)')).toHaveClass(
      'rounded-xl',
      'px-4',
      'py-3',
      'text-sm',
    );
  });

  it('renders NotFound for unknown project slugs', async () => {
    renderRoute('/work/not-a-project');
    expect(await screen.findByRole('heading', { name: 'Page not found.' })).toBeInTheDocument();
  });

  it('updates route metadata', async () => {
    renderRoute('/contact');
    await waitFor(() => expect(document.title).toBe('Contact | Norberto Taveras'));
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', expect.stringContaining('Get in touch'));
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow, noarchive');
  });

  it('provides metadata for every generated page', () => {
    const paths = new Set(pageDefinitions.map((page) => page.path));
    expect(paths.size).toBe(pageDefinitions.length);
    expect(paths.has('/work/compose-nav-transitions')).toBe(true);
  });

  it.each(pageDefinitions)('renders metadata for $path from the shared manifest', async ({ path, title, description }) => {
    renderRoute(path);
    await waitFor(() => expect(document.title).toBe(title));
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', description);
  });
});

describe('navigation and adaptable content', () => {
  it('opens, closes, and unlocks the mobile menu with Escape', async () => {
    const user = userEvent.setup();
    renderRoute('/');
    const trigger = screen.getByRole('button', { name: 'Open navigation menu' });

    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-controls', 'mobile-nav-panel');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const dialog = screen.getByRole('dialog', { name: 'Mobile navigation' });
    expect(dialog).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');
    expect(dialog.querySelector('a')).toHaveFocus();

    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Mobile navigation' })).not.toBeInTheDocument());
    expect(document.body.style.overflow).toBe('');
    expect(trigger).toHaveFocus();
  });

  it('closes the mobile menu on outside click and restores trigger focus', async () => {
    const user = userEvent.setup();
    renderRoute('/');
    const trigger = screen.getByRole('button', { name: 'Open navigation menu' });

    await user.click(trigger);
    const overlay = document.querySelector<HTMLDivElement>('div[aria-label="Close navigation menu"]');
    expect(overlay).not.toBeNull();
    fireEvent.mouseDown(overlay!);

    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Mobile navigation' })).not.toBeInTheDocument());
    expect(document.body.style.overflow).toBe('');
    expect(trigger).toHaveFocus();
  });

  it('renders every expertise group from data', () => {
    renderRoute('/about');
    const section = screen.getByTestId('expertise-section');
    for (const group of expertise) expect(section).toHaveTextContent(group.title);
  });

  it('wraps an arbitrary expertise group without fixed-row assumptions', () => {
    const skills = Array.from({ length: 14 }, (_, index) => `Skill ${index + 1}`);
    const { container } = render(<ExpertiseGroup group={{ title: 'New Platform', skills }} />);
    const chipContainer = container.querySelector('.flex-wrap');

    expect(chipContainer).toBeInTheDocument();
    for (const skill of skills) expect(screen.getByText(skill)).toBeInTheDocument();
  });

  it('uses the supplied public contact and resume links', () => {
    renderRoute('/contact');
    expect(screen.getByRole('link', { name: 'Email Me' })).toHaveAttribute('href', 'mailto:nmtaveras@outlook.com');
    expect(screen.getByRole('link', { name: 'Download Resume' })).toHaveAttribute('href', '/resume.pdf');
  });

  it('tracks Resume clicks with their page and placement', () => {
    const gtag = vi.fn();
    const preventNavigation = (event: MouseEvent) => event.preventDefault();
    document.addEventListener('click', preventNavigation);
    window.gtag = gtag;
    const home = renderRoute('/');

    const homeResumeLinks = document.querySelectorAll<HTMLAnchorElement>('[data-resume-placement]');
    expect([...homeResumeLinks].map((link) => link.dataset.resumePlacement)).toEqual(['header', 'home', 'footer']);
    fireEvent.click(document.querySelector<HTMLAnchorElement>('[data-resume-placement="home"]')!, { button: 1 });
    expect(gtag).toHaveBeenCalledWith('event', 'resume_download', {
      link_text: 'Download Resume',
      link_url: 'http://localhost:3000/resume.pdf',
      page_path: '/',
      placement: 'home',
    });

    home.unmount();
    renderRoute('/contact');
    expect([...document.querySelectorAll<HTMLAnchorElement>('[data-resume-placement]')].map((link) => link.dataset.resumePlacement)).toEqual([
      'header',
      'contact',
      'footer',
    ]);
    fireEvent.click(document.querySelector<HTMLAnchorElement>('[data-resume-placement="contact"]')!, { button: 1 });
    expect(gtag).toHaveBeenCalledWith('event', 'resume_download', expect.objectContaining({ placement: 'contact' }));

    document.removeEventListener('click', preventNavigation);
    window.gtag = undefined;
  });

  it('features the supplied production apps on the homepage', () => {
    renderRoute('/');

    expect(screen.getByRole('heading', { name: 'Co-op Live' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Suns • Mercury • Matchup Center' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View Co-op Live on Google Play' })).toHaveAttribute(
      'href',
      'https://play.google.com/store/apps/details?hl=en_US&id=com.venuetize.cooplive',
    );
    expect(screen.getByRole('link', { name: 'View Suns • Mercury • Matchup Center on Google Play' })).toHaveAttribute(
      'href',
      'https://play.google.com/store/apps/details?hl=en_US&id=com.yinzcam.nba.suns',
    );
  });

  it('starts the homepage hero directly with the headline', () => {
    renderRoute('/');

    const headline = screen.getByRole('heading', {
      level: 1,
      name: /Senior Android Engineer building scalable, polished mobile experiences/i,
    });
    expect(headline.parentElement?.firstElementChild).toBe(headline);
    expect(
      screen.getByText(
        'Specializing in performance, scalable architecture, and polished mobile experiences, with growing cross-platform experience in Kotlin Multiplatform and Compose Multiplatform.',
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText('Senior Android Engineer · Miami, FL')).not.toBeInTheDocument();
  });

  it('renders the supplied apps in More Professional Work', () => {
    renderRoute('/work');

    expect(screen.getByRole('heading', { name: 'Inter Miami + Nu Stadium' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Detroit Pistons' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bruins+TD Garden' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View Inter Miami + Nu Stadium on Google Play' })).toHaveAttribute(
      'href',
      'https://play.google.com/store/apps/details?hl=en_US&id=com.intermiamicf.androidapp',
    );
    expect(screen.getByRole('link', { name: 'View Detroit Pistons on Google Play' })).toHaveAttribute(
      'href',
      'https://play.google.com/store/apps/details?hl=en_US&id=com.b3connect.dmf.pistons',
    );
    expect(screen.getByRole('link', { name: 'View Bruins+TD Garden on Google Play' })).toHaveAttribute(
      'href',
      'https://play.google.com/store/apps/details?hl=en_US&id=com.tdgardenhub.android',
    );
  });

  it('hides the Personal Projects preview from the main Work page', () => {
    renderRoute('/work');

    expect(screen.queryByRole('heading', { name: 'Personal Projects' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'View All Personal Projects' })).not.toBeInTheDocument();
  });

  it('hides Experiments & Lab from the Work page and site navigation', async () => {
    const user = userEvent.setup();
    renderRoute('/work');

    expect(screen.queryByRole('heading', { name: 'Experiments & Lab' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'View All Lab Projects' })).not.toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).not.toHaveTextContent('Lab');

    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    expect(screen.getByRole('navigation', { name: 'Mobile navigation links' })).not.toHaveTextContent('Lab');
  });

  it('features Lantern in Open Source & Libraries on the Work page', () => {
    renderRoute('/work');

    expect(screen.getByRole('link', { name: 'View All Open Source' })).toHaveAttribute('href', '/work/open-source');
    expect(screen.getByRole('heading', { name: /lantern/i })).toBeInTheDocument();
    expect(screen.getByText('v0.2.0')).toBeInTheDocument();
    expect(screen.getByLabelText('Lantern stars')).toHaveTextContent('0');
    expect(screen.getByRole('link', { name: 'View Lantern on GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/NorbertoTaveras/lantern',
    );
    expect(screen.queryByRole('heading', { name: /android-utils-ktx/i })).not.toBeInTheDocument();
  });

  it('features Lantern in the complete Open Source catalog', () => {
    renderRoute('/work/open-source');

    expect(screen.getByRole('heading', { level: 2, name: 'lantern' })).toBeInTheDocument();
    expect(screen.getByText('A modular Android foundation SDK for common app infrastructure.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View lantern documentation' })).toHaveAttribute(
      'href',
      'https://norbertotaveras.github.io/lantern/',
    );
    expect(screen.getByRole('link', { name: 'View lantern on GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/NorbertoTaveras/lantern',
    );
    expect(screen.getByLabelText('lantern stars')).toHaveTextContent('0');
    expect(screen.getByLabelText('lantern forks')).toHaveTextContent('0');
    expect(screen.queryByRole('heading', { name: 'compose-nav-transitions' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'room-inspector' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'ktor-auth-bearer' })).not.toBeInTheDocument();
  });

  it('renders the additional production apps in the Professional Work catalog', () => {
    renderRoute('/work/professional');

    const apps = [
      ['Vegas Golden Knights', 'com.vegasgoldenknights.mobile'],
      ['T-Mobile Arena', 'com.lasvegasarena.TMobile'],
      ['Las Vegas Ballpark', 'com.lvballpark.android'],
      ['Churchill Downs', 'com.venuetize.churchilldowns'],
      ['Breeders’ Cup', 'com.yinzcam.venues.breederscup'],
      ['Santa Anita Park', 'com.venue.santaanita'],
      ['LAFC | BMO', 'com.venuetize.lafc'],
      ['New York Islanders + UBS Arena', 'com.venuetize.islanders'],
      ['Red Bull New York', 'com.venuetize.redbulls'],
      ['Angel City FC', 'com.venuetize.acfc'],
      ['Blue Bombers', 'com.smoothpay.bluebombers'],
      ['Belmont Park', 'com.nyra.belmontpark'],
    ] as const;

    for (const [title, packageName] of apps) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: `View ${title} on Google Play` })).toHaveAttribute(
        'href',
        expect.stringContaining(`id=${packageName}`),
      );
    }
  });

  it('hides placeholder projects from the Professional Work catalog', () => {
    renderRoute('/work/professional');

    for (const title of [
      'Global Fintech App',
      'Health Monitoring SDK',
      'E-Commerce App',
      'IoT Controller App',
      'Social Feed App',
      'Agency Client App',
    ]) {
      expect(screen.queryByRole('heading', { name: title })).not.toBeInTheDocument();
    }

    expect(screen.getByRole('heading', { name: 'Co-op Live' })).toBeInTheDocument();
  });

  it('renders resume-backed roles in the homepage experience preview', () => {
    renderRoute('/');
    const preview = document.querySelector('#experience-preview');

    expect(preview).toHaveTextContent('Senior Android Engineer');
    expect(preview).toHaveTextContent('Everi Holdings Inc.');
    expect(preview).toHaveTextContent('2022 - Present');
    expect(preview).toHaveTextContent('Software Engineer - Android');
    expect(preview).toHaveTextContent('Watsco');
    expect(preview).toHaveTextContent('2019 - 2022');
    expect(preview).not.toHaveTextContent('Fintech Global');
    expect(preview).not.toHaveTextContent('HealthTech Inc.');
  });
});
