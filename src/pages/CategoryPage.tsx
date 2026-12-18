import { useParams } from 'react-router-dom';
import { ShopPage } from './ShopPage';

const categoryMeta: Record<string, { title: string; subtitle: string }> = {
  women: { title: 'Women', subtitle: 'Womenswear' },
  men: { title: 'Men', subtitle: 'Menswear' },
  accessories: { title: 'Accessories', subtitle: 'Bags, Scarves & More' },
  dresses: { title: 'Dresses', subtitle: 'Womenswear' },
  tops: { title: 'Tops', subtitle: 'Womenswear & Menswear' },
  bottoms: { title: 'Bottoms', subtitle: 'Womenswear & Menswear' },
  outerwear: { title: 'Outerwear', subtitle: 'Jackets & Coats' },
  bags: { title: 'Bags', subtitle: 'Accessories' },
  scarves: { title: 'Scarves', subtitle: 'Accessories' },
  belts: { title: 'Belts', subtitle: 'Accessories' },
};

export const CategoryPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const cat = category || '';
  const meta = categoryMeta[cat] || { title: cat.charAt(0).toUpperCase() + cat.slice(1), subtitle: 'Shop' };

  return (
    <ShopPage
      categoryFilter={cat}
      title={meta.title}
      subtitle={meta.subtitle}
    />
  );
};
