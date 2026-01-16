import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../../components/header/header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { BackToTopComponent } from '../../../../components/back-to-top/back-to-top.component';
import { BreadcrumbComponent } from '../../../../components/breadcrumb/breadcrumb.component';
import { BreadcrumbItem } from '../../../../services/seo.service';
import { SeoService } from '../../../../services/seo.service';

@Component({
  selector: 'app-ptz',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './ptz.component.html',
  styleUrl: './ptz.component.css'
})
export class PtzComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'Kameralar', route: '/products/cameras' },
    { label: 'Outdoor Wifi Kameralar' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'Outdoor Wifi Kameralar',
      description: 'Küçə və açıq sahələr üçün hazırlanmış möhkəm və suya davamlı kameralar. Hava şəraitindən asılı olmayaraq işləyir.',
      keywords: 'outdoor kamera, küçə kamerası, IP65 kamera, suya davamlı kamera, WiFi outdoor kamera, Bakı',
      url: '/products/cameras/ptz'
    });
  }
}

