import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the portfolio introduction', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('I build digital products');
    expect(compiled.querySelector('.profile-photo')?.getAttribute('alt')).toBe('Saurabh Rane');
    expect(compiled.querySelector('#experience')?.textContent).toContain('Hike POS');
  });

  it('should animate retail checkout, secure payments, and field-work coordination', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelectorAll('.retail .mini-chart span')).toHaveLength(7);
    expect(compiled.querySelector('.retail-order')?.textContent).toContain('Sale complete');
    expect(compiled.querySelector('.retail-receipt')).not.toBeNull();
    expect(compiled.querySelector('.payment-card')?.textContent).toContain('2048');
    expect(compiled.querySelector('.payment-terminal')).not.toBeNull();
    expect(compiled.querySelector('.payment-success')?.textContent).toContain('Payment successful');
    expect(compiled.querySelectorAll('.field-activity')).toHaveLength(4);
    expect(compiled.querySelector('.phone-notice')?.textContent).toContain('New work assigned');
    expect(compiled.querySelector('.field-scene')?.textContent).toContain('Schedule synced');
    expect(compiled.querySelector('.field-scene')?.textContent).toContain('Evidence uploaded');
  });

  it('should answer portfolio questions in Bruno chat', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const launcher = compiled.querySelector('.bruno-launcher') as HTMLButtonElement;

    expect(launcher.getAttribute('aria-expanded')).toBe('false');
    expect(compiled.querySelector('.bruno-launcher-mark')?.getAttribute('src')).toBe('/bruno-ai-dog.svg');
    launcher.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.bruno-panel')).not.toBeNull();
    expect(compiled.querySelector('.bruno-avatar')?.getAttribute('src')).toBe('/bruno-ai-dog.svg');
    expect(compiled.querySelector('.bruno-launcher-mark')).toBeNull();
    expect(compiled.querySelector('.bruno-messages')?.textContent).toContain('Hi, I’m Bruno');

    const xeroQuestion = [...compiled.querySelectorAll('.bruno-suggestions button')]
      .find((button) => button.textContent?.includes('Xero')) as HTMLButtonElement;
    xeroQuestion.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.bruno-messages')?.textContent).toContain('Xero is listed under accounting');
    expect(compiled.querySelector('.bruno-messages')?.textContent).toContain('point-of-sale retail workflows');

    const input = compiled.querySelector('#bruno-question') as HTMLInputElement;
    input.value = 'What did he study?';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    compiled.querySelector('.bruno-form')?.dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();
    expect(compiled.querySelector('.bruno-messages')?.textContent).toContain('M.Sc. in Computer Science');
    expect(compiled.querySelector('.bruno-messages')?.textContent).toContain('CGPA of 7.01');

    input.value = 'Tell me about Saurabh’s experience';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    compiled.querySelector('.bruno-form')?.dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();
    expect(compiled.querySelector('.bruno-messages')?.textContent).toContain('Software Engineer at Hike POS');
    expect(compiled.querySelector('.bruno-messages')?.textContent).toContain('Software Developer at Shiv InfoTech');

    (compiled.querySelector('.bruno-close') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(compiled.querySelector('.bruno-panel')).toBeNull();
  });

  it('should show AI tools in the hero and selectable POS integrations without redirects', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const aiShowcase = compiled.querySelector('.hero-ai-showcase');
    const integrationShowcase = compiled.querySelector('.timeline .integration-showcase');
    const tools = aiShowcase?.querySelectorAll('.integration-node');
    const integrations = integrationShowcase?.querySelectorAll('.integration-node');
    expect(tools?.length).toBe(5);
    expect(integrations?.length).toBe(8);
    expect(aiShowcase?.textContent).toContain('Claude AI');
    expect(aiShowcase?.textContent).toContain('Conversational AI');
    expect(aiShowcase?.textContent).toContain('Generative AI');
    expect(aiShowcase?.textContent).toContain('AI Agents');
    expect(aiShowcase?.textContent).toContain('Agentic AI');
    expect(integrationShowcase?.textContent).toContain('INTEGRATIONS');
    expect(integrationShowcase?.textContent).toContain('QuickBooks Online');
    expect(integrationShowcase?.textContent).toContain('Unleashed');
    expect(integrationShowcase?.textContent.toLowerCase()).not.toContain('hike');
    expect(aiShowcase?.querySelectorAll('.integration-logo img').length).toBe(2);
    expect(integrationShowcase?.querySelectorAll('.integration-logo img').length).toBe(6);
    expect(compiled.querySelector('img[alt="Claude logo"]')).not.toBeNull();
    expect(compiled.querySelector('img[alt="Google Gemini logo"]')).not.toBeNull();
    expect(integrationShowcase?.querySelector('a')).toBeNull();
    expect(aiShowcase?.querySelector('.integration-detail')?.textContent).toContain('Claude AI');
    expect(integrationShowcase?.querySelector('.integration-detail')?.textContent).toContain('Xero');

    (tools?.[1] as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(aiShowcase?.querySelector('.integration-detail')?.textContent).toContain('Conversational AI');
    (integrations?.[1] as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(integrationShowcase?.querySelector('.integration-detail')?.textContent).toContain('QuickBooks Online');
  });

  it('should preview push notifications and Geotab Keyless controls', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.push-panel')?.textContent).toContain('Push notifications');
    expect(compiled.querySelector('.keyless-panel')?.textContent).toContain('Geotab Keyless');
    expect(compiled.querySelector('.keyless-panel')?.textContent).toContain('18.6');
    expect(compiled.querySelector('.demo-disclaimer')?.textContent).toContain('sample trip data');

    const tripButton = compiled.querySelector('.trip-toggle') as HTMLButtonElement;
    expect(tripButton.getAttribute('aria-pressed')).toBe('false');
    expect(tripButton.getAttribute('aria-label')).toBe('Start trip and engine');
    expect(compiled.querySelector('.keyless-audio-status')?.textContent).toContain('Press Start trip or Honk to hear sound.');
    tripButton.click();
    fixture.detectChanges();
    expect(tripButton.getAttribute('aria-pressed')).toBe('true');
    expect(tripButton.getAttribute('aria-label')).toBe('Stop trip and engine');
    expect(tripButton.textContent).toContain('Stop trip');

    const engineButton = compiled.querySelector('.engine-toggle') as HTMLButtonElement;
    expect(engineButton.getAttribute('aria-pressed')).toBe('true');
    tripButton.click();
    fixture.detectChanges();
    expect(engineButton.getAttribute('aria-pressed')).toBe('false');
    engineButton.click();
    fixture.detectChanges();
    expect(engineButton.getAttribute('aria-label')).toBe('Turn engine off');
    engineButton.click();
    fixture.detectChanges();
    expect(engineButton.getAttribute('aria-pressed')).toBe('false');

    const honkButton = compiled.querySelector('.honk-button') as HTMLButtonElement;
    expect(honkButton.getAttribute('aria-label')).toBe('Play horn sound');
    honkButton.click();
    fixture.detectChanges();
    expect(honkButton.classList.contains('is-honking')).toBe(true);
  });
});
