import 'dotenv/config';
import { db } from '../lib/db.js';
import {
  organization,
  member,
  timelineEvent,
  stat,
  resourceCategory,
  resource,
  galleryItem,
  highlight,
  testimonial,
} from './schema/index.js';

async function seed() {
  console.log('🌱 Seeding database...');

  // Organization
  await db.insert(organization).values({
    name: 'MGMP Bahasa Inggris Kabupaten Tana Toraja',
    description:
      'Musyawarah Guru Mata Pelajaran (MGMP) Bahasa Inggris Kabupaten Tana Toraja merupakan wadah profesional bagi para guru Bahasa Inggris pada jenjang SMP/MTs yang bertujuan untuk meningkatkan kompetensi dan kualitas pembelajaran Bahasa Inggris di sekolah.',
    vision:
      'Terwujudnya komunitas MGMP Bahasa Inggris Tana Toraja yang beriman dan bertaqwa kepada Tuhan Yang Maha Esa, profesional, kreatif, berpikir kritis, serta berkarakter dalam meningkatkan kompetensi guru untuk mewujudkan pembelajaran Bahasa Inggris yang berkualitas, inovatif, dan berintegritas.',
    mission: [
      'Menumbuhkan nilai keimanan dan ketaqwaan kepada Tuhan Yang Maha Esa dalam setiap kegiatan MGMP sebagai landasan moral dan etika profesi guru.',
      'Meningkatkan kompetensi profesional guru Bahasa Inggris melalui pelatihan, workshop, diskusi ilmiah, dan berbagi praktik baik dalam pembelajaran.',
      'Mengembangkan kemampuan berpikir kritis, kreatif, dan inovatif dalam merancang serta melaksanakan pembelajaran Bahasa Inggris yang menarik dan bermakna.',
      'Mendorong peningkatan kompetensi kognitif guru melalui penguatan penguasaan materi, strategi pembelajaran, serta pemanfaatan teknologi pendidikan.',
      'Membangun karakter guru yang berintegritas, kolaboratif, dan beretika dalam menjalankan tugas sebagai pendidik.',
      'Menciptakan komunitas belajar yang saling mendukung untuk meningkatkan kualitas pembelajaran dan hasil belajar siswa.',
      'Mengembangkan kegiatan refleksi dan penguatan spiritual untuk membentuk guru yang tidak hanya cerdas secara intelektual tetapi juga matang secara spiritual dan karakter.',
    ],
  });

  // Members (Pengurus Inti)
  await db.insert(member).values([
    {
      name: 'Sherly Surentu, S.Pd, S.Th',
      role: 'Ketua',
      imageUrl: '/sherly-surentu.png',
      sortOrder: 1,
    },
    {
      name: 'Herman Parapasan, S.Pd',
      role: 'Wakil Ketua',
      imageUrl: null,
      sortOrder: 2,
    },
    {
      name: 'Marwati Ali, S.Pd',
      role: 'Sekretaris',
      imageUrl: null,
      sortOrder: 3,
    },
    {
      name: 'Santiani Palangiran, S.Pd, M.Pd',
      role: 'Bendahara',
      imageUrl: null,
      sortOrder: 4,
    },
  ]);

  // Timeline Events
  await db.insert(timelineEvent).values([
    {
      year: 2012,
      title: 'Peletakan Batu Pertama',
      description:
        'Pembentukan inisiasi MGMP pertama oleh 15 guru pelopor di Rantepao untuk menyatukan visi pendidikan daerah.',
      sortOrder: 1,
    },
    {
      year: 2018,
      title: 'Ekspansi Digital',
      description:
        'Peluncuran modul pembelajaran digital pertama yang menjangkau sekolah-sekolah di pelosok Toraja Barat.',
      sortOrder: 2,
    },
    {
      year: 2024,
      title: 'E-MGMP Toraya',
      description:
        'Transformasi menjadi platform digital sanctuary yang terintegrasi, mendukung ribuan guru secara real-time.',
      sortOrder: 3,
    },
  ]);

  // Stats
  await db.insert(stat).values([
    { label: 'Guru Aktif', value: 65, subtitle: 'Pendidik profesional dari berbagai pelosok Toraja', sortOrder: 1 },
    { label: 'Sekolah Binaan', value: 25, subtitle: 'SMP/SMA/SMK yang terintegrasi secara digital', sortOrder: 2 },
    { label: 'Event Tahunan', value: 12, subtitle: 'Workshop, Seminar, dan English Competition', sortOrder: 3 },
  ]);

  // Resource Categories
  await db.insert(resourceCategory).values([
    { name: 'Semua Berkas', slug: 'semua', sortOrder: 0 },
    { name: 'Fase A (Kelas VII)', slug: 'fase-a', sortOrder: 1 },
    { name: 'Fase B (Kelas VIII)', slug: 'fase-b', sortOrder: 2 },
    { name: 'Fase C (Kelas IX)', slug: 'fase-c', sortOrder: 3 },
    { name: 'Administrasi', slug: 'administrasi', sortOrder: 4 },
  ]);

  // Highlights
  await db.insert(highlight).values([
    {
      title: 'Kurikulum Merdeka di Bumi Toraya',
      description: 'Strategi pengajaran Bahasa Inggris kontekstual berbasis kearifan lokal Tana Toraja.',
      tag: 'Workshop Utama',
      isFeatured: true,
      sortOrder: 1,
    },
    {
      title: "Field Trip Pendidik ke Kete' Kesu",
      description: null,
      tag: 'CULTURAL TRIP',
      isFeatured: false,
      sortOrder: 2,
    },
    {
      title: 'Rapat Koordinasi Semester Genap',
      description: null,
      tag: 'PLANNING',
      isFeatured: false,
      sortOrder: 3,
    },
  ]);

  // Testimonial
  await db.insert(testimonial).values({
    quote:
      'E-MGMP Toraya bukan sekadar platform digital, ia adalah manifestasi semangat gotong royong pendidik kita untuk membawa kualitas pendidikan Tana Toraja ke kancah global tanpa melupakan akar budaya.',
    authorName: 'Sherly Surentu, S.Pd, S.Th.',
    authorTitle: 'Ketua MGMP Bahasa Inggris Tana Toraja',
    authorImageUrl: '/sherly-surentu.png',
    isActive: true,
    sortOrder: 1,
  });

  console.log('✅ Seed completed successfully!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
