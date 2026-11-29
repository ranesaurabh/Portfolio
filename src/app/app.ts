import { Component, computed, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval, timer } from 'rxjs';

type ProjectCategory = 'All' | 'Backend' | 'Full stack';

interface Project {
  number: string;
  title: string;
  description: string;
  category: Exclude<ProjectCategory, 'All'>;
  tags: string[];
  visual: string;
}

interface AiTool {
  name: string;
  type: string;
  description: string;
  logo?: string;
  symbol?: 'chat' | 'sparkles' | 'agents' | 'agentic';
  color: string;
}

interface Integration {
  name: string;
  category: string;
  description: string;
  logo?: string;
  color: string;
  wordmark?: string;
}

interface BrunoMessage {
  speaker: 'Bruno' | 'You';
  text: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly destroyRef = inject(DestroyRef);

  protected readonly activeFilter = signal<ProjectCategory>('All');
  protected readonly menuOpen = signal(false);
  protected readonly activeAiTool = signal(0);
  protected readonly activeIntegration = signal(0);
  protected readonly keylessTripActive = signal(false);
  protected readonly keylessEngineActive = signal(false);
  protected readonly keylessHonkActive = signal(false);
  protected readonly keylessSoundStatus = signal('Press Start trip or Honk to hear sound.');
  protected readonly brunoOpen = signal(false);
  protected readonly brunoDraft = signal('');
  protected readonly brunoMessages = signal<BrunoMessage[]>([
    {
      speaker: 'Bruno',
      text: 'Hi, I’m Bruno! Ask me about Saurabh’s experience, education, skills, projects, or integrations.',
    },
  ]);
  protected readonly brunoSuggestions = ['What is Xero?', 'Tell me about the experience', 'What did he study?'];
  private readonly brunoThread = viewChild<ElementRef<HTMLDivElement>>('brunoThread');

  private audioContext: AudioContext | null = null;
  private engineOscillators: OscillatorNode[] = [];
  private engineGain: GainNode | null = null;

  protected readonly filters: ProjectCategory[] = ['All', 'Full stack', 'Backend'];

  protected readonly aiTools: AiTool[] = [
    {
      name: 'Claude AI',
      type: 'AI ASSISTANT',
      description:
        'Using Claude Code as an AI-assisted development partner for exploring solutions, debugging, and documentation.',
      logo: '/integrations/claude.svg',
      color: '#D97757',
    },
    {
      name: 'Conversational AI',
      type: 'NATURAL LANGUAGE',
      description:
        'Building natural, context-aware interactions that understand user intent and make digital experiences easier to use.',
      symbol: 'chat',
      color: '#82E9FF',
    },
    {
      name: 'Generative AI',
      type: 'CONTENT GENERATION',
      description:
        'Exploring generative AI for creating useful content, accelerating ideas, and supporting day-to-day engineering workflows.',
      logo: '/integrations/gemini.svg',
      color: '#9B8CFF',
    },
    {
      name: 'AI Agents',
      type: 'TOOL-AUGMENTED AI',
      description:
        'Exploring AI agents that can use tools, follow instructions, and assist with focused multi-step tasks.',
      symbol: 'agents',
      color: '#7FE0BD',
    },
    {
      name: 'Agentic AI',
      type: 'AUTONOMOUS WORKFLOWS',
      description:
        'Learning how agentic systems can plan, take actions, and adapt through feedback while keeping people in control.',
      symbol: 'agentic',
      color: '#FF9EDB',
    },
  ];

  protected readonly selectedAiTool = computed(
    () => this.aiTools[this.activeAiTool()],
  );

  protected readonly integrations: Integration[] = [
    {
      name: 'Xero',
      category: 'ACCOUNTING',
      description:
        'Accounting integration that keeps retail sales and financial information connected with Xero.',
      logo: '/integrations/xero.svg',
      color: '#13B5EA',
    },
    {
      name: 'QuickBooks Online',
      category: 'ACCOUNTING',
      description:
        'Connect store sales with QuickBooks Online to support accounting and day-to-day financial workflows.',
      logo: '/integrations/quickbooks.svg',
      color: '#2CA01C',
    },
    {
      name: 'MYOB',
      category: 'ACCOUNTING',
      description:
        'Link point-of-sale activity with MYOB accounting workflows for consistent retail and financial records.',
      logo: '/integrations/myob.svg',
      color: '#8D5CC7',
    },
    {
      name: 'Neto',
      category: 'E-COMMERCE',
      description:
        'Connect in-store retail with Neto online commerce operations.',
      color: '#FF8B5C',
      wordmark: 'NETO',
    },
    {
      name: 'BigCommerce',
      category: 'E-COMMERCE',
      description:
        'Bring retail operations together with a BigCommerce online store for connected commerce workflows.',
      logo: '/integrations/bigcommerce.svg',
      color: '#A8D86E',
    },
    {
      name: 'Shopify',
      category: 'E-COMMERCE',
      description:
        'Connect in-store and online selling, with products and stock shared between retail and Shopify.',
      logo: '/integrations/shopify.svg',
      color: '#95BF47',
    },
    {
      name: 'WooCommerce',
      category: 'E-COMMERCE',
      description:
        'Bring WooCommerce online selling and point-of-sale operations into a connected retail workflow.',
      logo: '/integrations/woocommerce.svg',
      color: '#96588A',
    },
    {
      name: 'Unleashed',
      category: 'INVENTORY',
      description:
        'Connect retail workflows with Unleashed inventory management to help coordinate stock operations.',
      color: '#E8B94F',
      wordmark: 'UNLEASHED',
    },
  ];

  constructor() {
    interval(5000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.activeAiTool.update((index) => (index + 1) % this.aiTools.length);
        this.activeIntegration.update((index) => (index + 1) % this.integrations.length);
      });
  }

  protected readonly selectedIntegration = computed(
    () => this.integrations[this.activeIntegration()],
  );

  protected readonly projects: Project[] = [
    {
      number: '01',
      title: 'Retail, without the friction.',
      description:
        'Cloud point-of-sale and retail management features built to help teams move from checkout to close with less busywork.',
      category: 'Full stack',
      tags: ['Angular', 'ASP.NET Core', 'MySQL'],
      visual: 'retail',
    },
    {
      number: '02',
      title: 'Payments that just flow.',
      description:
        'Secure payment gateway integrations with card tokenization, designed to make transactions safer and the checkout experience simpler.',
      category: 'Backend',
      tags: ['C#', 'Web API', 'Payments'],
      visual: 'payments',
    },
    {
      number: '03',
      title: 'Field work, in sync.',
      description:
        'A connected toolkit for inspections, issue tracking, scheduling, notifications, and evidence uploads.',
      category: 'Full stack',
      tags: ['ASP.NET Core', 'SQL Server', 'Expo'],
      visual: 'fieldwork',
    },
  ];

  protected readonly visibleProjects = computed(() => {
    const filter = this.activeFilter();
    return filter === 'All'
      ? this.projects
      : this.projects.filter((project) => project.category === filter);
  });

  protected readonly skillGroups = [
    {
      label: 'Languages',
      skills: ['C#', 'JavaScript', 'TypeScript', 'HTML & CSS'],
    },
    {
      label: 'Frameworks',
      skills: ['ASP.NET Core', 'Angular', 'Entity Framework Core', 'MVC', 'Bootstrap', 'CSS3'],
    },
    {
      label: 'Data',
      skills: ['MySQL', 'SQL Server', 'PostgreSQL', 'Data modelling'],
    },
    {
      label: 'Tools & practices',
      skills: ['Git & GitHub', 'Swagger', 'REST APIs', 'Claude Code', 'Prompt engineering'],
    },
    {
      label: 'Core concepts',
      skills: ['Relational schema design', 'ACID transactions', 'DBMS', 'OOP'],
    },
  ];

  protected setFilter(filter: ProjectCategory): void {
    this.activeFilter.set(filter);
  }

  protected selectAiTool(index: number): void {
    this.activeAiTool.set(index);
  }

  protected selectIntegration(index: number): void {
    this.activeIntegration.set(index);
  }

  protected toggleKeylessTrip(): void {
    const starting = !this.keylessTripActive();
    this.keylessTripActive.set(starting);
    this.keylessEngineActive.set(starting);

    if (starting) {
      this.startEngineSound();
    } else {
      this.stopEngineSound();
    }
  }

  protected toggleKeylessEngine(): void {
    const starting = !this.keylessEngineActive();
    this.keylessEngineActive.set(starting);
    if (!starting) this.keylessTripActive.set(false);

    if (starting) {
      this.startEngineSound();
    } else {
      this.stopEngineSound();
    }
  }

  protected triggerKeylessHonk(): void {
    this.keylessHonkActive.set(true);
    this.playHornSound();
    timer(900)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.keylessHonkActive.set(false));
  }

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined' || !window.AudioContext) {
      this.keylessSoundStatus.set('Sound effects are not supported by this browser.');
      return null;
    }

    this.audioContext ??= new window.AudioContext();
    return this.audioContext;
  }

  private startEngineSound(): void {
    const context = this.getAudioContext();
    if (!context) return;

    void context.resume().then(
      () => {
        if (!this.keylessEngineActive() || this.engineOscillators.length) return;

        const now = context.currentTime;
        const filter = context.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(380, now);

        const gain = context.createGain();
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.09, now + 0.18);
        gain.connect(filter);
        filter.connect(context.destination);

        const engine = context.createOscillator();
        engine.type = 'sawtooth';
        engine.frequency.setValueAtTime(58, now);
        engine.frequency.exponentialRampToValueAtTime(104, now + 0.42);
        engine.frequency.exponentialRampToValueAtTime(68, now + 0.9);
        engine.connect(gain);
        engine.start(now);

        const vibration = context.createOscillator();
        vibration.type = 'triangle';
        vibration.frequency.setValueAtTime(136, now);
        vibration.connect(gain);
        vibration.start(now);

        this.engineOscillators = [engine, vibration];
        this.engineGain = gain;
        this.keylessSoundStatus.set('Engine sound on.');
      },
      () => this.keylessSoundStatus.set('Audio could not start. Check your device sound settings.'),
    );
  }

  private stopEngineSound(): void {
    const context = this.audioContext;
    const gain = this.engineGain;
    const oscillators = this.engineOscillators;
    this.engineGain = null;
    this.engineOscillators = [];
    this.keylessSoundStatus.set('Engine sound off.');

    if (!context || !gain || oscillators.length === 0) return;

    const now = context.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    for (const oscillator of oscillators) {
      oscillator.stop(now + 0.4);
    }
  }

  private playHornSound(): void {
    const context = this.getAudioContext();
    if (!context) return;

    void context.resume().then(
      () => {
        const now = context.currentTime;
        const gain = context.createGain();
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.12, now + 0.025);
        gain.gain.setValueAtTime(0.12, now + 0.28);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
        gain.connect(context.destination);

        for (const frequency of [392, 494]) {
          const horn = context.createOscillator();
          horn.type = 'triangle';
          horn.frequency.setValueAtTime(frequency, now);
          horn.connect(gain);
          horn.start(now);
          horn.stop(now + 0.5);
        }

        this.keylessSoundStatus.set('Horn sound played.');
      },
      () => this.keylessSoundStatus.set('Audio could not start. Check your device sound settings.'),
    );
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected toggleBruno(): void {
    this.brunoOpen.update((open) => !open);
  }

  protected closeBruno(): void {
    this.brunoOpen.set(false);
  }

  protected updateBrunoDraft(event: Event): void {
    this.brunoDraft.set((event.currentTarget as HTMLInputElement).value);
  }

  protected submitBrunoMessage(event: Event): void {
    event.preventDefault();
    this.askBruno(this.brunoDraft());
  }

  protected askBruno(question: string): void {
    const text = question.trim();
    if (!text) return;

    this.brunoMessages.update((messages) => [
      ...messages,
      { speaker: 'You', text },
      { speaker: 'Bruno', text: this.answerBruno(text) },
    ]);
    this.brunoDraft.set('');
    queueMicrotask(() => {
      const thread = this.brunoThread()?.nativeElement;
      if (thread) thread.scrollTop = thread.scrollHeight;
    });
  }

  private answerBruno(question: string): string {
    const query = question.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();

    if (/\b(xero|quickbooks|myob|neto|bigcommerce|shopify|woocommerce|unleashed)\b/.test(query)) {
      const integration = this.integrations.find((item) =>
        query.includes(item.name.toLowerCase()),
      );
      if (integration) {
        const category = integration.category.toLowerCase();
        return `${integration.name} is listed under ${category}. Saurabh’s portfolio describes connecting it with point-of-sale retail workflows: ${integration.description}`;
      }
    }

    if (/\b(integrations?|platforms?)\b/.test(query)) {
      return 'The POS integration experience covers Xero, QuickBooks Online, MYOB, Neto, BigCommerce, Shopify, WooCommerce, and Unleashed—across accounting, e-commerce, and inventory workflows.';
    }

    if (/\b(education|degree|college|university|study|studied|cgpa|masters|master|msc)\b/.test(query)) {
      return 'Saurabh completed an M.Sc. in Computer Science at ASM College of Commerce, Science & Information Technology in Pune, from 2022 to 2024, with a CGPA of 7.01.';
    }

    if (/\b(shiv|previous|past|career|experience|work history|worked|employer|job)\b/.test(query)) {
      return 'Saurabh is a Software Engineer at Hike POS in Ahmedabad (May 2026–present), building cloud retail features with Angular, ASP.NET Core, C#, Web API, EF Core, and MySQL. Previously, he was a Software Developer at Shiv InfoTech (Oct 2024–May 2026), developing ASP.NET Core APIs and client applications, integrating payment gateways with card tokenization, push notifications, and Geotab Keyless workflows.';
    }

    if (/\b(geotab|keyless|vehicle|honk|trip)\b/.test(query)) {
      return 'At Shiv InfoTech, Saurabh worked on Geotab Keyless vehicle workflows, including start/stop trips, location, distance, and horn controls. The interactive vehicle panel on this portfolio is a visual demo with sample data, not a live vehicle connection.';
    }

    if (/\b(payment|payments|token|tokenization|gateway|checkout)\b/.test(query)) {
      return 'At Shiv InfoTech, Saurabh integrated secure payment gateways with card tokenization to help protect transactions and simplify checkout. The portfolio also shows an illustrative card-swipe and payment-success animation.';
    }

    if (/\b(push|notification|notifications)\b/.test(query)) {
      return 'Saurabh implemented push-notification features at Shiv InfoTech, including real-time updates to keep users informed.';
    }

    if (/\b(skill|skills|technology|technologies|tech stack|framework|language|database|tools)\b/.test(query)) {
      return 'Saurabh works with C#, ASP.NET Core, Web API, Entity Framework Core, Angular, TypeScript, MySQL, SQL Server, and PostgreSQL. His toolkit also includes REST APIs, Git, GitHub, and Swagger.';
    }

    if (/\b(project|projects|portfolio|built|build)\b/.test(query)) {
      return 'The portfolio highlights three areas: cloud POS and retail management, secure payment gateway integrations with card tokenization, and full-stack field-work tools for inspections, issues, scheduling, notifications, and evidence uploads.';
    }

    if (/\b(contact|email|phone|reach|hire)\b/.test(query)) {
      return 'You can reach Saurabh at saurabh.rane.work@gmail.com or +91 79842 93708. Use the Contact section or the résumé download for more details.';
    }

    return 'I can help with Saurabh’s experience, education, skills, projects, and POS integrations. Try asking “What is Xero?” or “What did he work on at Shiv InfoTech?”';
  }
}
