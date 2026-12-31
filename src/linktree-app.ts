import { html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { LightElement } from './components/light-element.ts'
import './components/link-card.ts'
import { profile, type LinkSection, type SectionLayout } from './data/links.ts'
import character from './assets/hero/adam-perxy-character.png'
import logo from './assets/hero/adam-perxy-logo.png'
import waveFill from './assets/bg/header-wave-a.svg'
import waveLine from './assets/bg/header-wave-b.svg'

const columns: Record<SectionLayout, string> = {
  pair: 'grid-cols-2 gap-x-3 gap-y-3.5',
  'pair-from-tablet': 'grid-cols-1 gap-3.5 md:grid-cols-2',
  single: 'grid-cols-1',
}

@customElement('linktree-app')
export class LinktreeApp extends LightElement {
  private renderSection({ title, layout, items }: LinkSection) {
    return html`
      <section class="flex flex-col gap-3.5">
        <div class="flex items-center gap-3">
          <h2 class="shrink-0 text-xl leading-[1.3] font-black text-azure-20">${title}</h2>
          <span class="heading-line" aria-hidden="true"></span>
        </div>
        <div class="grid ${columns[layout]}">
          ${items.map(
            (item) => html`<link-card
              class="block min-w-0"
              label=${item.label}
              description=${item.description}
              icon=${item.icon}
              variant=${item.variant}
              href=${item.href ?? ''}
              badge=${item.badge ?? ''}
            ></link-card>`,
          )}
        </div>
      </section>
    `
  }

  protected override render() {
    const { name, tagline, sections } = profile
    return html`
      <div class="page min-h-dvh xl:flex xl:items-center xl:px-6 xl:py-[86px]">
        <main
          class="mx-auto min-h-dvh w-full max-w-[420px] bg-page shadow-[0_1px_3px_#0000001f] md:min-h-0 md:max-w-[940px] md:bg-transparent md:px-10 md:pt-[46px] md:pb-[50px] md:shadow-none xl:flex xl:max-w-[1180px] xl:items-center xl:justify-center xl:gap-12 xl:p-0"
        >
          <header class="hero xl:shrink-0">
            <div class="hero-art">
              <img
                src=${waveFill}
                alt=""
                class="absolute inset-x-0 bottom-[-2px] h-[50px] w-full md:hidden"
              />
              <img
                src=${waveLine}
                alt=""
                class="absolute inset-x-0 bottom-6 h-[26px] w-full md:hidden"
              />
              <img
                src=${character}
                alt="Karakter anime ${name} berkacamata, memakai headphone dan memegang controller"
                class="hero-character"
              />
            </div>
            <h1 class="hero-logo"><img src=${logo} alt=${name} class="block h-auto w-full" /></h1>
            <p class="hero-tagline text-center font-bold text-azure-20">${tagline}</p>
          </header>

          <div
            class="flex flex-col gap-[30px] px-5 pb-9 md:gap-7 md:rounded-[32px] md:border-4 md:border-white md:bg-page md:px-6 md:pt-8 md:pb-[38px] xl:w-[696px] xl:shrink-0 xl:px-8"
          >
            ${sections.map((section) => this.renderSection(section))}
          </div>
        </main>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'linktree-app': LinktreeApp
  }
}
