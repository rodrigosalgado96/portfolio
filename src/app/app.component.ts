import { ChangeDetectionStrategy, Component, OnInit, computed, effect, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { CONFIG } from './config';
import { I18N, Lang } from './i18n';

interface Repo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

@Component({
  selector: 'app-root',
  imports: [NgOptimizedImage],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnInit {
  readonly cfg = CONFIG;
  readonly lang = signal<Lang>(this.initialLang());
  readonly t = computed(() => I18N[this.lang()]);
  readonly repos = signal<Repo[]>([]);
  readonly state = signal<'loading' | 'ok' | 'error'>('loading');

  constructor() {
    effect(() => {
      const l = this.lang();
      document.documentElement.lang = l === 'pt' ? 'pt-BR' : 'en';
      try { localStorage.setItem('lang', l); } catch { /* storage unavailable */ }
    });
  }

  async ngOnInit() {
    try {
      const res = await fetch(`https://api.github.com/users/${CONFIG.githubUser}/repos?per_page=100&sort=pushed`);
      if (!res.ok) throw new Error(String(res.status));
      let list = ((await res.json()) as Repo[]).filter(r => !r.fork && !r.archived);
      const pinned = CONFIG.pinnedRepos;
      if (pinned.length) {
        list = pinned.map(n => list.find(r => r.name === n)).filter((r): r is Repo => !!r);
      } else {
        list = list.filter(r => r.name !== CONFIG.githubUser && r.name !== 'portfolio');
      }
      this.repos.set(list.slice(0, CONFIG.maxRepos));
      this.state.set('ok');
    } catch {
      this.state.set('error');
    }
  }

  description(r: Repo): string | null {
    return CONFIG.descriptions[r.name]?.[this.lang()] ?? r.description;
  }

  fmt(date: string) {
    return new Date(date).toLocaleDateString(this.lang() === 'pt' ? 'pt-BR' : 'en-US', { month: 'short', year: 'numeric' });
  }

  private initialLang(): Lang {
    try { return localStorage.getItem('lang') === 'pt' ? 'pt' : 'en'; } catch { return 'en'; }
  }
}
