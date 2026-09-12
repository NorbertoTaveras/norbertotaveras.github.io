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
});
