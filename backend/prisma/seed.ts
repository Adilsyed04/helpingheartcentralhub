/**
 * Sanitized seed data for development databases.
 *
 * Everything here is made up: no real people, chapters, schools or events.
 * Emails use example.com, a domain reserved for examples.
 *
 * Re-runnable: it deletes every existing row first, then inserts fresh data.
 * That is why it refuses to run when NODE_ENV is "production".
 *
 * Run with: npx prisma db seed
 */
import 'dotenv/config';
import { readFileSync } from 'node:fs';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';

if (process.env['NODE_ENV'] === 'production') {
  throw new Error('Refusing to seed: NODE_ENV is "production". The seed deletes all data.');
}

const connectionString = process.env['DATABASE_URL'];
if (!connectionString) {
  throw new Error('DATABASE_URL is missing. Set it in backend/.env.');
}

// RDS certificates are signed by Amazon's own certificate authority, which Node
// doesn't trust by default. DATABASE_CA_PATH points at Amazon's CA bundle so
// the connection is both encrypted and verified.
const caPath = process.env['DATABASE_CA_PATH'];
const adapter = new PrismaPg({
  connectionString: connectionString.replace(/[?&]sslmode=[^&]*/, ''),
  ...(caPath ? { ssl: { ca: readFileSync(caPath, 'utf8') } } : {}),
});
const prisma = new PrismaClient({ adapter });

async function clearAllData() {
  // Children before parents, because of the RESTRICT foreign keys.
  // Deleting events also removes their volunteer links (CASCADE).
  await prisma.event_Items.deleteMany();
  await prisma.event.deleteMany();
  await prisma.member.deleteMany();
  await prisma.chapter.deleteMany();
  await prisma.user.deleteMany();
}

async function main() {
  await clearAllData();

  // --- Chapters -----------------------------------------------------------
  const north = await prisma.chapter.create({
    data: { name: 'Demo Chapter North', school: 'Northfield State University (fictional)' },
  });
  const south = await prisma.chapter.create({
    data: { name: 'Demo Chapter South', school: 'Southbrook College (fictional)' },
  });
  const east = await prisma.chapter.create({
    data: { name: 'Demo Chapter East' }, // school left empty on purpose
  });

  // --- Users (login accounts; auth_sub stands in for a Cognito id) --------
  const people = ['Alex Rivera', 'Jordan Lee', 'Sam Patel', 'Taylor Kim', 'Morgan Diaz', 'Casey Nguyen'];
  const [alex, jordan, sam, taylor, morgan, casey] = await Promise.all(
    people.map((full_name, i) =>
      prisma.user.create({
        data: {
          full_name,
          email: `${full_name.toLowerCase().replace(' ', '.')}@example.com`,
          auth_sub: `seed-user-${i + 1}`,
        },
      }),
    ),
  );
  if (!alex || !jordan || !sam || !taylor || !morgan || !casey) throw new Error('User seed failed');

  // --- Memberships (Jordan belongs to two chapters) -----------------------
  const member = (user_id: bigint, chapter_id: number, role: 'MEMBER' | 'BOARD' | 'PRESIDENT') =>
    prisma.member.create({ data: { user_id, chapter_id, role } });

  const alexNorth = await member(alex.id, north.id, 'PRESIDENT');
  const jordanNorth = await member(jordan.id, north.id, 'BOARD');
  const samNorth = await member(sam.id, north.id, 'MEMBER');
  const taylorSouth = await member(taylor.id, south.id, 'PRESIDENT');
  const morganSouth = await member(morgan.id, south.id, 'MEMBER');
  const jordanSouth = await member(jordan.id, south.id, 'MEMBER');
  const caseyEast = await member(casey.id, east.id, 'PRESIDENT');

  // --- Events ---------------------------------------------------------------
  await prisma.event.create({
    data: {
      chapter_id: north.id,
      created_by: alexNorth.id,
      title: 'Fall Toiletry Drive',
      location: 'Student Center, Room 204',
      description: 'Collected and packed hygiene kits for a local shelter.',
      starts_at: new Date('2026-10-18'),
      ends_at: new Date('2026-10-18'),
      attendance: 60,
      volunteer_count: 12,
      organizer_count: 4,
      people_served: 150,
      partners: ['Campus Pharmacy (fictional)', 'Student Senate (fictional)'],
      event_promotion_strategies: [
        { name: 'Instagram', description: '3 posts and 2 stories', result: '~1.2k accounts reached, 85 likes' },
        { name: 'Flyers', description: '50 flyers around campus', result: 'Not measured' },
      ],
      reflection: 'Ran out of soap early; order more next time.',
      help_served: {
        create: [
          { name: 'Toothbrushes', quantity: 200, help_type: 'GOOD' },
          { name: 'Soap bars', quantity: 150, help_type: 'GOOD' },
        ],
      },
      volunteer_ids: { connect: [{ id: jordanNorth.id }, { id: samNorth.id }] },
    },
  });

  await prisma.event.create({
    data: {
      chapter_id: north.id,
      created_by: jordanNorth.id,
      title: 'Free Health Screening Day',
      location: 'Community Center Gym',
      description: 'Free basic health and dental checks with volunteer clinicians.',
      starts_at: new Date('2026-11-08'),
      ends_at: new Date('2026-11-08'),
      attendance: 80,
      volunteer_count: 9,
      organizer_count: 3,
      people_served: 65,
      partners: ['Riverside Clinic (fictional)'],
      event_promotion_strategies: [
        { name: 'Email newsletter', description: 'Sent to 400 subscribers', result: '38% open rate' },
      ],
      reflection: 'Dental line was long; book a second dentist.',
      help_served: {
        create: [
          { name: 'Blood pressure checks', quantity: 45, help_type: 'SERVICE' },
          { name: 'Dental check-ups', quantity: 20, help_type: 'SERVICE', description: 'Basic cleaning and exam' },
        ],
      },
      volunteer_ids: { connect: [{ id: samNorth.id }] },
    },
  });

  await prisma.event.create({
    data: {
      chapter_id: south.id,
      created_by: taylorSouth.id,
      title: 'Winter Coat Collection',
      location: 'Library Lobby',
      description: 'Two-day coat and scarf drive.',
      starts_at: new Date('2026-11-22'),
      ends_at: new Date('2026-11-23'), // multi-day event
      attendance: 45,
      volunteer_count: 7,
      organizer_count: 2,
      people_served: 110,
      partners: [],
      event_promotion_strategies: [
        { name: 'Instagram', description: '1 post', result: '~400 accounts reached' },
      ],
      reflection: 'Most donations came on day two; promote earlier.',
      help_served: {
        create: [
          { name: 'Coats', quantity: 85, help_type: 'GOOD' },
          { name: 'Scarves', quantity: 40, help_type: 'GOOD' },
        ],
      },
      volunteer_ids: { connect: [{ id: morganSouth.id }, { id: jordanSouth.id }] },
    },
  });

  await prisma.event.create({
    data: {
      chapter_id: south.id,
      created_by: taylorSouth.id,
      title: 'Thanksgiving Food Pantry',
      location: 'Campus Ministry Hall',
      description: 'Pre-Thanksgiving pantry with take-home meals.',
      starts_at: new Date('2026-11-25'),
      ends_at: new Date('2026-11-25'),
      attendance: 120,
      volunteer_count: 15,
      organizer_count: 5,
      people_served: 210,
      partners: ['Southbrook Food Bank (fictional)'],
      event_promotion_strategies: [],
      reflection: 'Smooth event; needed more carts for heavy boxes.',
      help_served: {
        create: [
          { name: 'Canned goods', quantity: 300, help_type: 'GOOD' },
          { name: 'Turkey dinners', quantity: 25, help_type: 'GOOD' },
        ],
      },
    },
  });

  // Like an old migrated report: a volunteer count but no linked volunteers,
  // and an unknown attendance (null, not 0).
  await prisma.event.create({
    data: {
      chapter_id: east.id,
      created_by: caseyEast.id,
      title: 'Back-to-School Supply Giveaway',
      location: 'East Hall Courtyard',
      description: 'School supplies for local K-12 students.',
      starts_at: new Date('2026-09-05'),
      ends_at: new Date('2026-09-05'),
      volunteer_count: 6,
      partners: [],
      event_promotion_strategies: [
        { name: 'Flyers', description: 'Posted at two elementary schools', result: 'Not measured' },
      ],
      reflection: 'Backpacks ran out in the first hour.',
      help_served: {
        create: [
          { name: 'Backpacks', quantity: 60, help_type: 'GOOD' },
          { name: 'Notebook packs', quantity: 120, help_type: 'GOOD' },
        ],
      },
    },
  });

  const counts = {
    users: await prisma.user.count(),
    chapters: await prisma.chapter.count(),
    members: await prisma.member.count(),
    events: await prisma.event.count(),
    event_items: await prisma.event_Items.count(),
  };
  console.log('Seeded:', counts);
}

try {
  await main();
} finally {
  await prisma.$disconnect();
}
