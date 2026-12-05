const womenNames = [
  'Soft Ribbed Mini Dress',
  'Satin Night Out Dress',
  'Everyday Sculpt Bodysuit',
  'Main Character Blazer',
  'Weekend Wide Leg Jeans',
  'After Hours Corset Top',
  'Essential Knit Sweater',
  'Holiday Sequin Dress',
  'Classic Denim Jacket',
  'Second Skin Long Sleeve Top',
]

const kidsNames = [
  'Mini Trendsetter Tee',
  'Little Icon Hoodie',
  'Play All Day Jogger Set',
  'Future MVP Varsity Jacket',
  'Mini Star Graphic Top',
  'Weekend Cargo Pants',
  'Nova Kids Knit Sweater',
  'Mini Fashion Track Suit',
  'Everyday Denim Jeans',
  'Little Legend Dress',
]

const womenFashionImages = [
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=700&q=85',
]

const kidsFashionImages = [
  'https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=700',
  'https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg?auto=compress&cs=tinysrgb&w=700',
  'https://images.pexels.com/photos/3662845/pexels-photo-3662845.jpeg?auto=compress&cs=tinysrgb&w=700',
  'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=700',
  'https://images.pexels.com/photos/1648373/pexels-photo-1648373.jpeg?auto=compress&cs=tinysrgb&w=700',
  'https://images.pexels.com/photos/1699030/pexels-photo-1699030.jpeg?auto=compress&cs=tinysrgb&w=700',
  'https://images.pexels.com/photos/1620761/pexels-photo-1620761.jpeg?auto=compress&cs=tinysrgb&w=700',
  'https://images.pexels.com/photos/3933020/pexels-photo-3933020.jpeg?auto=compress&cs=tinysrgb&w=700',
]

const colors = [
  'Black',
  'Blue',
  'White',
  'Pink',
  'Red',
  'Green',
  'Purple',
  'Brown',
]

const womenSizes = ['XS', 'S', 'M', 'L']
const kidsSizes = ['XS', 'S', 'M', 'L', 'XL']

const categoryOffsets = {
  'new-in': 0,
  clothing: 2,
  dresses: 4,
  sale: 6,
  girls: 1,
  boys: 3,
}

const pageSettings = [
  {
    department: 'women',
    category: 'new-in',
    startId: 1000,
    names: womenNames,
    images: womenFashionImages,
    sale: false,
  },
  {
    department: 'women',
    category: 'clothing',
    startId: 2000,
    names: womenNames,
    images: womenFashionImages,
    sale: false,
  },
  {
    department: 'women',
    category: 'dresses',
    startId: 3000,
    names: womenNames,
    images: womenFashionImages,
    sale: false,
  },
  {
    department: 'women',
    category: 'sale',
    startId: 4000,
    names: womenNames,
    images: womenFashionImages,
    sale: true,
  },
  {
    department: 'kids',
    category: 'new-in',
    startId: 5000,
    names: kidsNames,
    images: kidsFashionImages,
    sale: false,
  },
  {
    department: 'kids',
    category: 'clothing',
    startId: 6000,
    names: kidsNames,
    images: kidsFashionImages,
    sale: false,
  },
  {
    department: 'kids',
    category: 'girls',
    startId: 7000,
    names: kidsNames,
    images: kidsFashionImages,
    sale: false,
  },
  {
    department: 'kids',
    category: 'boys',
    startId: 8000,
    names: kidsNames,
    images: kidsFashionImages,
    sale: false,
  },
]

function createImageUrl(images, category, index) {
  const offset = categoryOffsets[category] || 0
  const imageIndex = (index + offset) % images.length

  return images[imageIndex]
}

function createProducts(page) {
  return Array.from({ length: 30 }, (_, index) => {
    const price = 18.99 + (index % 8) * 4

    const productName =
      page.names[index % page.names.length]

    return {
      id: page.startId + index,

      name: `${productName} ${index + 1}`,

      price: Number(price.toFixed(2)),

      oldPrice: page.sale
        ? Number((price + 25).toFixed(2))
        : undefined,

      department: page.department,

      category: page.category,

      color: colors[index % colors.length],

      size:
        page.department === 'women'
          ? womenSizes[index % womenSizes.length]
          : kidsSizes[index % kidsSizes.length],

      badge: page.sale
        ? 'SALE'
        : index < 6
          ? 'NEW'
          : undefined,

      image: createImageUrl(
        page.images,
        page.category,
        index,
      ),
    }
  })
}

export const products = pageSettings.flatMap(createProducts)