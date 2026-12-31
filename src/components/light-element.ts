import { LitElement } from 'lit'

/** Render ke light DOM agar utility class Tailwind berlaku. */
export abstract class LightElement extends LitElement {
  protected override createRenderRoot() {
    return this
  }
}
