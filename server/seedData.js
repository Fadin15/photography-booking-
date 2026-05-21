const pool = require('./db');
const bcrypt = require('bcrypt');

const seedData = async () => {
    []
    try {
        console.log('Seeding data...');

        // 1. Create Photographers
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash('password123', salt);
        const photographers = [

{
    username: 'rahul_visuals',
    email: 'rahul@photohub.com',

    bio:
    'Wedding and cinematic photographer based in Chandigarh.',

    location: 'Chandigarh',

    rating: 4.9,

    reviews_count: 148,

    experience_years: 6,

    completed_projects: 320
},

{
    username: 'frames_by_ayaan',
    email: 'ayaan@photohub.com',

    bio:
    'Portrait and fashion photographer specializing in Instagram shoots.',

    location: 'Delhi',

    rating: 4.8,

    reviews_count: 96,

    experience_years: 4,

    completed_projects: 210
},

{
    username: 'himachal_lens',
    email: 'himachal@photohub.com',

    bio:
    'Landscape and travel photographer capturing Himachal valleys.',

    location: 'Shimla',

    rating: 4.7,

    reviews_count: 84,

    experience_years: 5,

    completed_projects: 180
},

{
    username: 'momentswithneha',
    email: 'neha@photohub.com',

    bio:
    'Maternity, newborn and family photography expert.',

    location: 'Mohali',

    rating: 5.0,

    reviews_count: 172,

    experience_years: 7,

    completed_projects: 410
}
];
        for (const p of photographers) {
            const userRes = await pool.query(
                'INSERT INTO users (username, email, password_hash, role) VALUES ($1, $2, $3, $4) ON CONFLICT (email) DO NOTHING RETURNING id',
                [p.username, p.email, passwordHash, 'photographer']
            );

            if (userRes.rows.length > 0) {
                const userId = userRes.rows[0].id;
                await pool.query(
                    'INSERT INTO profiles (user_id, bio, location, rating, reviews_count, experience_years, completed_projects) VALUES ($1, $2, $3, $4, $5, $6, $7)',
                    [   userId,p.bio, p.location,p.rating,p.reviews_count,p.experience_years, p.completed_projects

                    ]
                );
                console.log(`Created photographer: ${p.username}`);
            }
        }

        // 2. Create Clients
        const clients = [
            { username: 'happy_client', email: 'client@example.com' },
            { username: 'traveler_joe', email: 'joe@example.com' },
        ];

        for (const c of clients) {
            await pool.query(
                'INSERT INTO users (username, email, password_hash, role) VALUES ($1, $2, $3, $4) ON CONFLICT (email) DO NOTHING',
                [c.username, c.email, passwordHash, 'client']
            );
            console.log(`Created client: ${c.username}`);
        }

        // Get photographer IDs
        const photoUsers = await pool.query("SELECT id, username FROM users WHERE role = 'photographer'");
        const photoMap = {};
        photoUsers.rows.forEach(u => photoMap[u.username] = u.id);

        // 3. Create Offerings
    const offerings = [

    {
        photographer: 'rahul_visuals',

        title: 'Pre Wedding Shoot',

        description:
        'Cinematic pre wedding shoot with edited reels, candid moments and outdoor couple photography at premium locations.',

        price: 18000,

        image_url:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    },

    {
        photographer: 'rahul_visuals',

        title: 'Haldi Ceremony Coverage',

        description:
        'Complete haldi ceremony photography with candid family moments, rituals and color-focused cinematic edits.',

        price: 12000,

        image_url:
        'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
    },

    {
        photographer: 'frames_by_ayaan',

        title: 'Instagram Reel Shoot',

        description:
        'Professional vertical reel shoot for influencers, creators and personal branding with trending cinematic editing.',

        price: 5000,

        image_url:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
    },

    {
        photographer: 'frames_by_ayaan',

        title: 'Cafe Photoshoot',

        description:
        'Aesthetic indoor cafe portraits perfect for Instagram, portfolios and lifestyle content creation.',

        price: 3500,

        image_url:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=800&q=80',
    },

    {
        photographer: 'himachal_lens',

        title: 'Travel Couple Shoot',

        description:
        'Outdoor travel photography session in mountains, valleys and scenic Himachal locations with cinematic editing.',

        price: 9000,

        image_url:
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
    },

    {
        photographer: 'himachal_lens',

        title: 'Drone Wedding Coverage',

        description:
        '4K drone wedding coverage including aerial bride entry, baraat shots and cinematic venue footage.',

        price: 25000,

        image_url:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    },

    {
        photographer: 'momentswithneha',

        title: 'Maternity Shoot',

        description:
        'Elegant maternity photography session with indoor and outdoor concepts, dress guidance and edited album delivery.',

        price: 8000,

        image_url:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
    },

    {
        photographer: 'momentswithneha',

        title: 'Graduation Photoshoot',

        description:
        'Professional graduation portraits for students with cinematic edits and social media optimized photos.',

        price: 4000,

        image_url:
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
    },

    {
        photographer: 'rahul_visuals',

        title: 'Birthday Event Coverage',

        description:
        'Complete birthday event photography including candid shots, cake ceremony and edited highlight album.',

        price: 7000,

        image_url:
        'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=800&q=80',
    },

    {
        photographer: 'frames_by_ayaan',

        title: 'Corporate Event Coverage',

        description:
        'Professional photography coverage for conferences, seminars, office events and networking sessions.',

        price: 15000,

        image_url:
        'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    }
];

        for (const o of offerings) {
            const pid = photoMap[o.photographer];
            if (pid) {
                await pool.query(
                    'INSERT INTO photography_offerings (photographer_id, title, description, price, image_url) VALUES ($1, $2, $3, $4, $5)',
                    [pid, o.title, o.description, o.price, o.image_url]
                );
                console.log(`Created offering: ${o.title}`);
            }
        }

        console.log('Data seeding completed!');
    } catch (err) {
        console.error('Error seeding data:', err);
    } finally {
        pool.end();
    }
};

seedData();
