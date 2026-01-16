import { Injectable } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

export interface BreadcrumbItem {
  label: string;
  route?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private defaultTitle = 'Star Electronics | Premium Elektronika və Təhlükəsizlik Sistemləri | Bakı, Azərbaycan';
  private defaultDescription = 'Star Electronics - Bakıda premium elektronika mağazası. Təhlükəsizlik kameraları, damafonlar, proyektorlar, TV Boxlar və aksesuarlar.';
  private baseUrl = 'https://starelectronics.az';

  constructor(
    private titleService: Title,
    private metaService: Meta
  ) {}

  setPageTitle(title: string) {
    const fullTitle = title ? `${title} | Star Electronics` : this.defaultTitle;
    this.titleService.setTitle(fullTitle);
  }

  setMetaDescription(description: string) {
    const metaDescription = description || this.defaultDescription;
    this.metaService.updateTag({ name: 'description', content: metaDescription });
    this.metaService.updateTag({ property: 'og:description', content: metaDescription });
    this.metaService.updateTag({ name: 'twitter:description', content: metaDescription });
  }

  setMetaTags(data: {
    title?: string;
    description?: string;
    keywords?: string;
    image?: string;
    url?: string;
    breadcrumbs?: BreadcrumbItem[];
  }) {
    const title = data.title ? `${data.title} | Star Electronics` : this.defaultTitle;
    const description = data.description || this.defaultDescription;
    const url = data.url ? `${this.baseUrl}${data.url}` : this.baseUrl;
    const image = data.image || `${this.baseUrl}/assets/images/logo.jpeg`;

    // Set title
    this.setPageTitle(data.title || '');

    // Set description
    this.setMetaDescription(description);

    // Set keywords
    if (data.keywords) {
      this.metaService.updateTag({ name: 'keywords', content: data.keywords });
    }

    // Open Graph tags
    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:url', content: url });
    this.metaService.updateTag({ property: 'og:image', content: image });

    // Twitter tags
    this.metaService.updateTag({ name: 'twitter:title', content: title });
    this.metaService.updateTag({ name: 'twitter:url', content: url });
    this.metaService.updateTag({ name: 'twitter:image', content: image });

    // Canonical URL
    this.metaService.updateTag({ rel: 'canonical', href: url });

    // Breadcrumb Schema
    if (data.breadcrumbs && data.breadcrumbs.length > 0) {
      this.setBreadcrumbSchema(data.breadcrumbs);
    }
  }

  setBreadcrumbSchema(breadcrumbs: BreadcrumbItem[]) {
    const breadcrumbList = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.label,
        item: item.route ? `${this.baseUrl}${item.route}` : `${this.baseUrl}/`
      }))
    };

    // Remove existing breadcrumb schema if any
    const existingScript = document.querySelector('script[type="application/ld+json"][data-breadcrumb]');
    if (existingScript) {
      existingScript.remove();
    }

    // Add new breadcrumb schema
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-breadcrumb', 'true');
    script.textContent = JSON.stringify(breadcrumbList);
    document.head.appendChild(script);
  }

  setProductSchema(product: {
    name: string;
    description: string;
    image?: string;
    category?: string;
    brand?: string;
  }) {
    const productSchema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: product.image || `${this.baseUrl}/assets/images/logo.jpeg`,
      category: product.category || 'Elektronika',
      brand: {
        '@type': 'Brand',
        name: product.brand || 'Star Electronics'
      },
      offers: {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        priceCurrency: 'AZN',
        seller: {
          '@type': 'Organization',
          name: 'Star Electronics'
        }
      }
    };

    // Remove existing product schema if any
    const existingScript = document.querySelector('script[type="application/ld+json"][data-product]');
    if (existingScript) {
      existingScript.remove();
    }

    // Add new product schema
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-product', 'true');
    script.textContent = JSON.stringify(productSchema);
    document.head.appendChild(script);
  }
}

