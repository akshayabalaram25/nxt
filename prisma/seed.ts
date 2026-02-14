const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const categories = [
    { name: 'Electronics', slug: 'electronics', description: 'Latest gadgets and tech equipment.', imageUrl: 'https://images.unsplash.com/photo-1498049860654-af1a5c5668ba?w=800&q=80' },
    { name: 'Fashion', slug: 'fashion', description: 'Trendy clothing and accessories.', imageUrl: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80' },
    { name: 'Home & Living', slug: 'home-living', description: 'Elevate your living space.', imageUrl: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&q=80' },
    { name: 'Beauty', slug: 'beauty', description: 'Skincare and makeup essentials.', imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdd403cc2?w=800&q=80' },
    { name: 'Sports', slug: 'sports', description: 'Gear up for your next adventure.', imageUrl: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&q=80' },
];

const products = [
    // Electronics
    {
        title: 'Sony WH-1000XM5 Wireless Headphones',
        slug: 'sony-wh1000xm5',
        description: 'Industry-leading noise cancellation, exceptional sound quality, and crystal-clear hands-free calling.',
        price_paise: 2999000,
        compare_at_paise: 3499000,
        categorySlug: 'electronics',
        image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80',
        isFeatured: true,
        isNew: true
    },
    {
        title: 'Apple MacBook Air M2',
        slug: 'macbook-air-m2',
        description: 'Supercharged by M2 chip. 13.6-inch Liquid Retina display. Up to 18 hours of battery life.',
        price_paise: 11490000,
        compare_at_paise: 11990000,
        categorySlug: 'electronics',
        image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=80',
        isFeatured: true,
        isBestSeller: true
    },
    {
        title: 'Samsung Galaxy S24 Ultra',
        slug: 'samsung-s24-ultra',
        description: 'The ultimate Galaxy AI phone with titanium frame and 200MP camera.',
        price_paise: 12999900,
        compare_at_paise: 13499900,
        categorySlug: 'electronics',
        image: 'https://images.unsplash.com/photo-1610945265078-38584e12e8b9?w=800&q=80',
        isNew: true
    },
    {
        title: 'Logitech MX Master 3S',
        slug: 'logitech-mx-master-3s',
        description: 'Performance wireless mouse with 8K DPI tracking and quiet clicks.',
        price_paise: 999500,
        compare_at_paise: 1099500,
        categorySlug: 'electronics',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80',
    },

    // Fashion
    {
        title: 'Men\'s Slim Fit Cotton Kurta',
        slug: 'mens-cotton-kurta',
        description: 'Traditional Indian wear crafted from premium breathable cotton.',
        price_paise: 149900,
        compare_at_paise: 249900,
        categorySlug: 'fashion',
        image: 'https://images.unsplash.com/photo-1589810635657-23294847e93d?w=800&q=80',
        isBestSeller: true
    },
    {
        title: 'Women\'s Handloom Saree',
        slug: 'womens-handloom-saree',
        description: 'Elegant handloom saree with intricate border design, perfect for festivals.',
        price_paise: 499900,
        compare_at_paise: 899900,
        categorySlug: 'fashion',
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80',
        isNew: true
    },
    {
        title: 'Classic Aviator Sunglasses',
        slug: 'aviator-sunglasses',
        description: 'Timeless style with UV protection lenses and metal frame.',
        price_paise: 299900,
        categorySlug: 'fashion',
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80',
    },
    {
        title: 'Leather Messenger Bag',
        slug: 'leather-messenger-bag',
        description: 'Genuine leather laptop bag with multiple compartments.',
        price_paise: 599900,
        compare_at_paise: 799900,
        categorySlug: 'fashion',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
    },

    // Home & Living
    {
        title: 'Smart LED Bulb (RGB)',
        slug: 'smart-led-bulb',
        description: 'App-controlled multicolor LED bulb compatible with Alexa and Google Assistant.',
        price_paise: 89900,
        compare_at_paise: 149900,
        categorySlug: 'home-living',
        image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=800&q=80',
        isBestSeller: true
    },
    {
        title: 'Modern Ceramic Vases Set',
        slug: 'ceramic-vases',
        description: 'Minimalist ceramic vases to enhance your home decor.',
        price_paise: 199900,
        categorySlug: 'home-living',
        image: 'https://images.unsplash.com/photo-1581783342308-f792ca11df53?w=800&q=80',
    },
    {
        title: 'Air Purifier 4 Lite',
        slug: 'air-purifier-4-lite',
        description: 'Breathe clean air with HEPA filter, displays real-time air quality.',
        price_paise: 999900,
        compare_at_paise: 1299900,
        categorySlug: 'home-living',
        image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80',
        isFeatured: true
    },

    // Beauty
    {
        title: 'Vitamin C Face Serum',
        slug: 'vitamin-c-serum',
        description: 'Brightening serum for radiant and glowing skin.',
        price_paise: 59900,
        compare_at_paise: 99900,
        categorySlug: 'beauty',
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80',
        isBestSeller: true
    },
    {
        title: 'Organic Bamboo Toothbrush Set',
        slug: 'bamboo-toothbrush',
        description: 'Eco-friendly biodegradable toothbrushes, pack of 4.',
        price_paise: 29900,
        categorySlug: 'beauty',
        image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=800&q=80',
    },

    // Sports
    {
        title: 'Yoga Mat Premium',
        slug: 'yoga-mat-premium',
        description: 'Non-slip 6mm thick yoga mat for comfortable workouts.',
        price_paise: 129900,
        compare_at_paise: 199900,
        categorySlug: 'sports',
        image: 'https://images.unsplash.com/photo-1592432678010-d591555065a6?w=800&q=80',
    },
    {
        title: 'Adjustable Dumbbells Set',
        slug: 'adjustable-dumbbells',
        description: 'Space-saving adjustable dumbbells 5-25kg.',
        price_paise: 499900,
        compare_at_paise: 799900,
        categorySlug: 'sports',
        image: 'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=800&q=80',
        isNew: true
    }
];

async function main() {
    console.log('Start seeding...');

    // Seed Categories
    for (const cat of categories) {
        const category = await prisma.category.upsert({
            where: { slug: cat.slug },
            update: {},
            create: {
                name: cat.name,
                slug: cat.slug,
                description: cat.description,
                imageUrl: cat.imageUrl,
            },
        });
        console.log(`Created category: ${category.name}`);
    }

    // Seed Products
    for (const prod of products) {
        const category = await prisma.category.findUnique({ where: { slug: prod.categorySlug } });
        if (!category) continue;

        const product = await prisma.product.upsert({
            where: { slug: prod.slug },
            update: {},
            create: {
                title: prod.title,
                slug: prod.slug,
                description: prod.description,
                price_paise: prod.price_paise,
                compare_at_paise: prod.compare_at_paise,
                categoryId: category.id,
                status: 'active',
                images: JSON.stringify([prod.image]),
                tags: prod.isNew ? 'new' : (prod.isBestSeller ? 'bestseller' : 'regular'),
                isFeatured: prod.isFeatured || false,
                isNew: prod.isNew || false,
                isBestSeller: prod.isBestSeller || false,
            },
        });
        console.log(`Created product: ${product.title}`);

        // Create a default variant if not exists
        const count = await prisma.productVariant.count({ where: { productId: product.id } });
        if (count === 0) {
            await prisma.productVariant.create({
                data: {
                    productId: product.id,
                    sku: `${product.slug}-STD`,
                    stock: Math.floor(Math.random() * 100) + 10,
                    price_paise: product.price_paise,
                }
            });
        }
    }

    console.log('Seeding finished.');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
