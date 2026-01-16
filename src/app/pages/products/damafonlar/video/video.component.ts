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
  selector: 'app-video',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './video.component.html',
  styleUrl: './video.component.css'
})
export class VideoComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'Damafonlar', route: '/products/damafonlar' },
    { label: 'Smart Damafonlar' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'Smart Damafonlar',
      description: 'Tuya və RL smart damafon sistemləri. 7" və 10" ekran ölçüləri ilə HD video və smart funksiyalar.',
      keywords: 'smart damafon, video damafon, Tuya damafon, RL damafon, HD damafon, Bakı',
      url: '/products/damafonlar/video'
    });
  }
}

