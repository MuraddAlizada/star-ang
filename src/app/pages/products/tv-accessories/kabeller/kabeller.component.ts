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
  selector: 'app-kabeller',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './kabeller.component.html',
  styleUrl: './kabeller.component.css'
})
export class KabellerComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'TV Aksesuarları', route: '/products/tv-accessories' },
    { label: 'HDMI Kabellər' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'HDMI Kabellər',
      description: 'Yüksək sürətli HDMI kabellər. 8K dəstəyi və 48Gbps sürət ilə yüksək keyfiyyətli görüntü.',
      keywords: 'HDMI kabel, HDMI 2.1, 8K kabel, 4K kabel, yüksək sürətli kabel, Bakı',
      url: '/products/tv-accessories/kabeller'
    });
  }
}

