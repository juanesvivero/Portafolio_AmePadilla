import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const posts = [
    {
      instagram_id: 'ig_mock_001',
      image_url: 'https://images.unsplash.com/photo-1622228511631-0734db41e7f0?w=800&q=80',
      caption: '¡Subcampeón en el torneo de este fin de semana! 🥈🏸 Tres días de competencia intensa, pero valió la pena.',
      media_type: 'IMAGE',
    },
    {
      instagram_id: 'ig_mock_002',
      image_url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
      caption: 'Estudiando arquitectura de la nube y optimizando bases de datos. 💻☁️',
      media_type: 'IMAGE',
    },
    {
      instagram_id: 'ig_mock_003',
      image_url: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&q=80',
      caption: 'Tarde de código y un buen café para recargar energías. ☕',
      media_type: 'IMAGE',
    },
    {
      instagram_id: 'ig_mock_004',
      image_url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
      caption: 'Cerrando anillos. Día de pecho y espalda completado. 💪',
      media_type: 'IMAGE',
    },
    {
      instagram_id: 'ig_mock_005',
      image_url: 'https://images.unsplash.com/photo-1555529733-0e67056058ab?w=800&q=80',
      caption: 'Planificando la ruta y preparando todo para el próximo viaje. ¡Lisboa, allá vamos! ✈️🇵🇹',
      media_type: 'IMAGE',
    },
    {
      instagram_id: 'ig_mock_006',
      image_url: 'https://images.unsplash.com/photo-1510915361894-faa8b4174415?w=800&q=80',
      caption: 'Descubriendo nuevas obras en la galería de arte contemporáneo. 🎨✨',
      media_type: 'IMAGE',
    },
    {
      instagram_id: 'ig_mock_007',
      image_url: 'https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=800&q=80',
      caption: 'Practicando unos acordes en la guitarra acústica para relajar la mente. 🎸',
      media_type: 'IMAGE',
    }
  ];

  console.log('Iniciando el sembrado de datos...');
  
  for (const post of posts) {
    await prisma.instagramPost.upsert({
      where: { instagram_id: post.instagram_id },
      update: {},
      create: post,
    });
  }
  
  console.log('¡Datos de prueba insertados con éxito!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
