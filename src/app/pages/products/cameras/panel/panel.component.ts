import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../../components/header/header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { BackToTopComponent } from '../../../../components/back-to-top/back-to-top.component';
import { BreadcrumbComponent, BreadcrumbItem } from '../../../../components/breadcrumb/breadcrumb.component';
import { SeoService } from '../../../../services/seo.service';

@Component({
  selector: 'app-panel',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './panel.component.html',
  styleUrl: './panel.component.css'
})
export class PanelComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'Kameralar', route: '/products/cameras' },
    { label: 'Solar Panelli Kameralar' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'Solar Panelli Kameralar',
      description: 'Günəş enerjisi ilə işləyən müstəqil kameralar. Kabelsiz quraşdırma və elektrik ehtiyacı yoxdur. Ekoloji və iqtisadi həll.',
      keywords: 'solar kamera, günəş enerjisi kamera, kabelsiz kamera, ekoloji kamera, müstəqil kamera, Bakı',
      url: '/products/cameras/panel'
    });
  }
}

