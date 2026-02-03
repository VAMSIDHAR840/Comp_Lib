import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { icons } from './icon-list';

@Component({
  selector: 'lib-custom-icon',
  template: `<div
    class="d-flex align-items-center"
    [innerHtml]="sanitizedSvg"></div>`,
})
export class CustomIconComponent implements OnChanges {
  @Input() name: string = '';
  @Input() color: string = 'secondary';
  @Input() width?: number = 18;
  @Input() height?: number = 18;
  private biz_colors: { [key: string]: string } = {
    primary: 'var(--biz-primary-color)',
    secondary: 'var(--biz-secondary-color)',
    danger: 'var(--biz-danger-color)',
    warning: 'var(--biz-warning-color)',
    success: 'var(--biz-success-color)',
    white: 'var(--biz-header-bg-color)',
    disabled: 'var(--button-disabled-stroke)',
    default: '#ffffff',
  };
  public sanitizedSvg: SafeHtml = '';

  constructor(private sanitizer: DomSanitizer) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['color'] || changes['width'] || changes['height']) {
      this.updateSvg();
    }
  }

  ngOnInit() {
    this.updateSvg();
  }

  private updateSvg() {
    const svg = icons[this.name];
    if (!svg) {
      // console.error(`Icon "${this.name}" not found.`);
      return;
    }

    const color = this.biz_colors[this.color] || this.color;
    const width = this.width ? `${this.width}px` : '100%';
    const height = this.height ? `${this.height}px` : '100%';

    let updatedSvg = svg.replace(/#616161/g, color);
    updatedSvg = updatedSvg
      .replace(/width=".*?"/, `width="${width}"`)
      .replace(/height=".*?"/, `height="${height}"`);

    if (!updatedSvg.includes('width=')) {
      updatedSvg = updatedSvg.replace(
        '<svg',
        `<svg width="${width}" height="${height}"`
      );
    }

    this.sanitizedSvg = this.sanitizer.bypassSecurityTrustHtml(updatedSvg);
  }
}
