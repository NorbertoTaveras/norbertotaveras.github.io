import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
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
  it.each([
    ['/', /Senior Android Engineer building scalable/i],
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

  it('keeps Work active for descendant routes', () => {
    renderRoute('/work/fintech-app');
    const workLinks = screen.getAllByRole('link', { name: 'Work' });
    expect(workLinks.some((link) => link.getAttribute('aria-current') === 'page')).toBe(true);
  });

  it('renders category-aware project navigation', () => {
    renderRoute('/work/sideapp-01');
    expect(screen.getByRole('link', { name: 'Back to Personal Projects' })).toHaveAttribute('href', '/work/personal');
    expect(screen.getByLabelText('Breadcrumb')).toHaveTextContent('Personal Projects');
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

  it('renders NotFound for unknown project slugs', async () => {
    renderRoute('/work/not-a-project');
    expect(await screen.findByRole('heading', { name: 'Page not found.' })).toBeInTheDocument();
  });

  it('updates route metadata', async () => {
    renderRoute('/contact');
    await waitFor(() => expect(document.title).toBe('Contact | Norberto Taveras'));
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', expect.stringContaining('Get in touch'));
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

    expect(screen.getByRole('heading', { name: /lantern/i })).toBeInTheDocument();
    expect(screen.getByText('v0.2.0')).toBeInTheDocument();
    expect(screen.getByLabelText('Lantern stars')).toHaveTextContent('0');
    expect(screen.getByRole('link', { name: 'View Lantern on GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/NorbertoTaveras/lantern',
    );
    expect(screen.queryByRole('heading', { name: /android-utils-ktx/i })).not.toBeInTheDocument();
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
