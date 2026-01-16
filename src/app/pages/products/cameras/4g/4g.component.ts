import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../../components/header/header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { BackToTopComponent } from '../../../../components/back-to-top/back-to-top.component';
import { BreadcrumbComponent } from '../../../../components/breadcrumb/breadcrumb.component';
import { SeoService, BreadcrumbItem } from '../../../../services/seo.service';

@Component({
  selector: 'app-4g',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './4g.component.html',
  styleUrl: './4g.component.css'
})
export class FourGComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'Kameralar', route: '/products/cameras' },
    { label: '4G Sim Kartlı Kameralar' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: '4G Sim Kartlı Kameralar',
      description: '4G sim kartlı kameralar - WiFi bağlantıya ehtiyac yoxdur. Sim kartla mobil şəbəkə üzərindən işləyir. Hər yerdə quraşdırıla bilər.',
      keywords: '4G kamera, sim kartlı kamera, mobil kamera, WiFi ehtiyacı yoxdur, uzaq məsafə kamera, Bakı',
      url: '/products/cameras/4g',
      breadcrumbs: this.breadcrumbItems
    });
  }
}

