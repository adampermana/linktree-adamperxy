import { html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { LightElement } from './light-element.ts'
import chevron from '../assets/icons/chevron.svg'
import type { CardVariant } from '../data/links.ts'

interface VariantStyle {
  box: string
  icon: string
  title: string
  desc: string
}

const frame =
  'flex items-center border-2 border-azure-20 text-azure-20 outline-offset-4 focus-visible:outline-3 focus-visible:outline-azure-20'

// Kartu yang bisa diklik naik 2px saat hover; bayangan memanjang agar tetap menapak.
const lift =
  'motion-safe:transition-[transform,box-shadow] motion-safe:hover:-translate-y-0.5'

const variants: Record<CardVariant, VariantStyle> = {
  social: {
    box: `min-h-[62px] gap-2.5 rounded-[18px] bg-white px-2.5 py-2 shadow-[0_4px_0_var(--color-azure-20)] ${lift} motion-safe:hover:shadow-[0_6px_0_var(--color-azure-20)]`,
    icon: 'size-10',
    title: 'text-base',
    desc: 'text-[13px] leading-[1.35] text-azure-35',
  },
  highlight: {
    box: `min-h-[76px] gap-3.5 rounded-[20px] bg-dandelion px-3.5 py-3 shadow-[0_5px_0_var(--color-azure-20)] ${lift} motion-safe:hover:shadow-[0_7px_0_var(--color-azure-20)]`,
    icon: 'size-12',
    title: 'text-[17px]',
    desc: 'text-sm leading-[1.4] text-azure-20',
  },
  plain: {
    box: `min-h-[76px] gap-3.5 rounded-[20px] bg-white px-3.5 py-3 shadow-[0_5px_0_var(--color-azure-20)] ${lift} motion-safe:hover:shadow-[0_7px_0_var(--color-azure-20)]`,
    icon: 'size-12',
    title: 'text-[17px]',
    desc: 'text-sm leading-[1.4] text-azure-35',
  },
  soon: {
    box: 'min-h-[76px] gap-3.5 rounded-[20px] border-dashed bg-soft px-3.5 py-3',
    icon: 'size-12',
    title: 'text-[17px]',
    desc: 'text-sm leading-[1.4] text-azure-20',
  },
}

@customElement('link-card')
export class LinkCard extends LightElement {
  @property() label = ''
  @property() description = ''
  @property() icon = ''
  @property() variant: CardVariant = 'plain'
  @property() href = ''
  @property() badge = ''

  protected override render() {
    const s = variants[this.variant]
    const showChevron = this.variant === 'highlight' || this.variant === 'plain'
    const classes = `${frame} ${s.box}`

    const content = html`
      <img src=${this.icon} alt="" class="shrink-0 ${s.icon}" />
      <span class="min-w-0 flex-1">
        <span class="block truncate leading-[1.3] font-extrabold ${s.title}">${this.label}</span>
        <span class="block truncate font-medium ${s.desc}">${this.description}</span>
      </span>
      ${this.badge
        ? html`<span
            class="shrink-0 rounded-full bg-azure-20 px-3 py-[4.5px] text-[13px] leading-[1.4] font-extrabold text-white"
            >${this.badge}</span
          >`
        : nothing}
      ${showChevron
        ? html`<img src=${chevron} alt="" class="size-[22px] shrink-0 md:hidden" />`
        : nothing}
    `

    if (!this.href) {
      return html`<div aria-disabled="true" class=${classes}>${content}</div>`
    }
    return html`<a
      href=${this.href}
      target="_blank"
      rel="noopener noreferrer"
      class=${classes}
      >${content}</a
    >`
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'link-card': LinkCard
  }
}
