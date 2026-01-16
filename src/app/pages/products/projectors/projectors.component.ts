import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../components/header/header.component';
import { FooterComponent } from '../../../components/footer/footer.component';
import { BackToTopComponent } from '../../../components/back-to-top/back-to-top.component';
import { SeoService } from '../../../services/seo.service';

@Component({
  selector: 'app-projectors',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent],
  templateUrl: './projectors.component.html',
  styleUrl: './projectors.component.css'
})
export class ProjectorsComponent implements OnInit {
  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'Proyektor Sistemləri',
      description: 'Ev kinoteatrı, ofis və mini proyektorlar. Yüksək keyfiyyətli görüntü və müasir funksiyalar.',
      keywords: 'proyektor, ev kinoteatrı proyektor, mini proyektor, UHD proyektor, HDR proyektor, Bakı',
      url: '/products/projectors'
    });
  }
}
