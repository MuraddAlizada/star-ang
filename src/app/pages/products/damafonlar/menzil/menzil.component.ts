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
  selector: 'app-menzil',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './menzil.component.html',
  styleUrl: './menzil.component.css'
})
export class MenzilComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'Damafonlar', route: '/products/damafonlar' },
    { label: 'Mənzil Damafonları' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'Mənzil Damafonları',
      description: 'Çox mənzilli binalar üçün peşəkar damafon sistemləri. Çox istifadəçi, qapı açma və kart oxuyucu funksiyaları.',
      keywords: 'mənzil damafonu, çox mənzil damafon, RL damafon, Tuya damafon, qapı açma sistemi, Bakı',
      url: '/products/damafonlar/menzil'
    });
  }
}

