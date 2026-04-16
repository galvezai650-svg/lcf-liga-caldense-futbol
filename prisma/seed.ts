import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const db = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...');

  const seedPath = path.join(__dirname, '..', 'db', 'seed-data.json');
  const seedData = JSON.parse(fs.readFileSync(seedPath, 'utf-8'));

  // Limpiar tablas en orden (respetando relaciones)
  console.log('🗑️  Limpiando datos existentes...');
  await db.topScorer.deleteMany();
  await db.standing.deleteMany();
  await db.resolution.deleteMany();
  await db.match.deleteMany();
  await db.team.deleteMany();
  await db.galleryItem.deleteMany();
  await db.infoCard.deleteMany();
  await db.carouselSlide.deleteMany();
  await db.sponsor.deleteMany();
  await db.event.deleteMany();
  await db.news.deleteMany();
  await db.tournament.deleteMany();
  await db.adminUser.deleteMany();
  console.log('✅ Datos existentes eliminados');

  // Insertar datos en orden
  console.log('📥 Insertando datos...');

  if (seedData.adminUsers?.length) {
    for (const item of seedData.adminUsers) {
      await db.adminUser.create({ data: item });
    }
    console.log(`  ✅ ${seedData.adminUsers.length} AdminUsers`);
  }

  if (seedData.tournaments?.length) {
    for (const item of seedData.tournaments) {
      await db.tournament.create({ data: item });
    }
    console.log(`  ✅ ${seedData.tournaments.length} Tournaments`);
  }

  if (seedData.teams?.length) {
    for (const item of seedData.teams) {
      await db.team.create({ data: item });
    }
    console.log(`  ✅ ${seedData.teams.length} Teams`);
  }

  if (seedData.matches?.length) {
    for (const item of seedData.matches) {
      await db.match.create({ data: item });
    }
    console.log(`  ✅ ${seedData.matches.length} Matches`);
  }

  if (seedData.news?.length) {
    for (const item of seedData.news) {
      await db.news.create({ data: item });
    }
    console.log(`  ✅ ${seedData.news.length} News`);
  }

  if (seedData.events?.length) {
    for (const item of seedData.events) {
      await db.event.create({ data: item });
    }
    console.log(`  ✅ ${seedData.events.length} Events`);
  }

  if (seedData.sponsors?.length) {
    for (const item of seedData.sponsors) {
      await db.sponsor.create({ data: item });
    }
    console.log(`  ✅ ${seedData.sponsors.length} Sponsors`);
  }

  if (seedData.carouselSlides?.length) {
    for (const item of seedData.carouselSlides) {
      await db.carouselSlide.create({ data: item });
    }
    console.log(`  ✅ ${seedData.carouselSlides.length} CarouselSlides`);
  }

  if (seedData.infoCards?.length) {
    for (const item of seedData.infoCards) {
      await db.infoCard.create({ data: item });
    }
    console.log(`  ✅ ${seedData.infoCards.length} InfoCards`);
  }

  if (seedData.galleryItems?.length) {
    for (const item of seedData.galleryItems) {
      await db.galleryItem.create({ data: item });
    }
    console.log(`  ✅ ${seedData.galleryItems.length} GalleryItems`);
  }

  if (seedData.resolutions?.length) {
    for (const item of seedData.resolutions) {
      await db.resolution.create({ data: item });
    }
    console.log(`  ✅ ${seedData.resolutions.length} Resolutions`);
  }

  if (seedData.standings?.length) {
    for (const item of seedData.standings) {
      await db.standing.create({ data: item });
    }
    console.log(`  ✅ ${seedData.standings.length} Standings`);
  }

  if (seedData.topScorers?.length) {
    for (const item of seedData.topScorers) {
      await db.topScorer.create({ data: item });
    }
    console.log(`  ✅ ${seedData.topScorers.length} TopScorers`);
  }

  console.log('🎉 Seed completado exitosamente!');
}

main()
  .catch((e) => {
    console.error('❌ Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
