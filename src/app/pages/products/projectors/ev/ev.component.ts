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
  selector: 'app-ev',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './ev.component.html',
  styleUrl: './ev.component.css'
})
export class EvComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'Proyektorlar', route: '/products/projectors' },
    { label: 'Proyektorlar' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'Proyektorlar',
      description: 'Ev kinoteatrı üçün yüksək keyfiyyətli proyektorlar. UHD, yüksək lümen və HDR dəstəyi ilə.',
      keywords: 'proyektor, ev kinoteatrı, UHD proyektor, HDR proyektor, Bakı',
      url: '/products/projectors/ev'
    });
  }
}

