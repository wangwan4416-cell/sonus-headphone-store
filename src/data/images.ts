export const placeholderImages = {
  hero: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1920&q=80',
    'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=1920&q=80',
    'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=1920&q=80',
  ],
  brandStory: 'https://images.unsplash.com/photo-1598653222000-6b7b7a552625?w=800&q=80',
  technology: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&q=80',
  about: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
}

export function getProductImage(id: string, index: number = 0): string {
  const productImages: Record<string, string[]> = {
    'aurum-x1': [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
      'https://images.unsplash.com/photo-1618366712011-f4ae9c647dcb?w=600&q=80',
    ],
    'sonus-pro': [
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80',
      'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600&q=80',
    ],
    'aurum-iems': ['https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=600&q=80'],
    'studio-mk2': ['https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=600&q=80'],
    'aura-sport': ['https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&q=80'],
    'aurum-dac': ['https://images.unsplash.com/photo-1615526675259-1c7e4861a42f?w=600&q=80'],
  }
  const images = productImages[id] || ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80']
  return images[index % images.length]
}
