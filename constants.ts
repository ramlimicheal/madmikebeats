
import { Beat, Testimonial, License, FaqItem } from './types';

export const BEATS: Beat[] = [
  {
    id: 1,
    title: 'Neon Dreams',
    artist: 'Mad Mike',
    bpm: 140,
    key: 'C# Minor',
    genre: 'Trap',
    mood: 'Energetic',
    tags: ['synth', '808', 'dark'],
    artworkUrl: 'https://picsum.photos/seed/neon/500/500',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    soundCloudUrl: 'https://soundcloud.com/YOUR_ACCOUNT/neon-dreams', // Replace with your actual SoundCloud track URL
    price: { basic: 30, premium: 80, exclusive: 300 },
  },
  {
    id: 2,
    title: 'Midnight Drive',
    artist: 'Mad Mike',
    bpm: 90,
    key: 'F Minor',
    genre: 'Lo-Fi',
    mood: 'Chill',
    tags: ['relax', 'study', 'vinyl'],
    artworkUrl: 'https://picsum.photos/seed/midnight/500/500',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    soundCloudUrl: 'https://soundcloud.com/YOUR_ACCOUNT/midnight-drive', // Replace with your actual SoundCloud track URL
    price: { basic: 25, premium: 70, exclusive: 250 },
  },
  {
    id: 3,
    title: 'Sunrise',
    artist: 'Mad Mike',
    bpm: 120,
    key: 'G Major',
    genre: 'R&B',
    mood: 'Uplifting',
    tags: ['soulful', 'piano', 'smooth'],
    artworkUrl: 'https://picsum.photos/seed/sunrise/500/500',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    soundCloudUrl: 'https://soundcloud.com/YOUR_ACCOUNT/sunrise', // Replace with your actual SoundCloud track URL
    price: { basic: 35, premium: 90, exclusive: 400 },
  },
  {
    id: 4,
    title: 'After Hours',
    artist: 'Mad Mike',
    bpm: 125,
    key: 'A Minor',
    genre: 'Drill',
    mood: 'Gritty',
    tags: ['uk', 'hard', 'bass'],
    artworkUrl: 'https://picsum.photos/seed/hours/500/500',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    soundCloudUrl: 'https://soundcloud.com/YOUR_ACCOUNT/after-hours', // Replace with your actual SoundCloud track URL
    price: { basic: 30, premium: 80, exclusive: 350 },
  },
  {
    id: 5,
    title: 'Lost Tapes',
    artist: 'Mad Mike',
    bpm: 85,
    key: 'D Minor',
    genre: 'Boom Bap',
    mood: 'Nostalgic',
    tags: ['90s', 'classic', 'drums'],
    artworkUrl: 'https://picsum.photos/seed/tapes/500/500',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    soundCloudUrl: 'https://soundcloud.com/YOUR_ACCOUNT/lost-tapes', // Replace with your actual SoundCloud track URL
    price: { basic: 25, premium: 70, exclusive: 250 },
  },
  {
    id: 6,
    title: 'Velocity',
    artist: 'Mad Mike',
    bpm: 150,
    key: 'E Minor',
    genre: 'Trap',
    mood: 'Intense',
    tags: ['aggressive', 'synth', 'fast'],
    artworkUrl: 'https://picsum.photos/seed/velocity/500/500',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    soundCloudUrl: 'https://soundcloud.com/YOUR_ACCOUNT/velocity', // Replace with your actual SoundCloud track URL
    price: { basic: 40, premium: 100, exclusive: 500 },
  },
];

export const TESTIMONIALS: Testimonial[] = [
    { quote: "The production quality is top-notch. These beats helped me complete my EP. Exactly what Indian hip-hop needs.", name: 'Raftaar', role: 'Hip-Hop Artist, Mumbai' },
    { quote: "Clean, professional beats with instant delivery. The licensing was straightforward. Perfect for my tracks.", name: 'Seedhe Maut', role: 'Rap Duo, New Delhi' },
    { quote: "Found the perfect sound for my next release. The quality speaks for itself. Highly recommended for serious artists.", name: 'Divine', role: 'Rapper & Producer, Mumbai' },
    { quote: "Been using these beats for my YouTube content. Great variety and the files are crystal clear. Worth every rupee.", name: 'Priya Malik', role: 'Content Creator, Bangalore' },
    { quote: "As an independent artist, finding quality beats is crucial. This is my go-to source now. Authentic and professional.", name: 'MC Altaf', role: 'Underground Artist, Hyderabad' },
    { quote: "The boom bap collection is fire. Takes me back to the golden era while staying fresh. Respect to the producer.", name: 'Naezy', role: 'Rapper, Mumbai' },
];

export const LICENSES: License[] = [
    {
        title: 'Standard',
        price: '$49',
        priceSubtitle: 'Per License',
        features: [
            { text: 'Untagged MP3 + WAV', included: true },
            { text: '10,000 distribution copies', included: true },
            { text: '100,000 audio/video streams', included: true },
            { text: '1 music video', included: true },
            { text: 'Royalties split 50/50', included: true },
            { text: 'Live (for profit) performances', included: true },
            { text: 'Studio quality track stems', included: false },
            { text: 'Radio airplay', included: false },
            { text: 'YouTube Monetization', included: false },
        ],
        bestFor: 'Demos & Mixtapes',
        isPopular: false,
        isDark: false,
        detailedInfo: {
            whoThisIsFor: 'This beginner license is ideal for beginner artists aiming to release their first songs on music streaming services like Spotify, Apple Music, etc.',
            description: [
                'It includes industry-quality, tag-free, single MP3 & WAV files.',
                'Note that track stems are not included, which may limit the final song\'s quality.',
                'Restrictions apply to live performances, radio streams, and distribution on major streaming platforms.'
            ]
        }
    },
    {
        title: 'Professional',
        price: '$99',
        priceSubtitle: 'Per License',
        features: [
            { text: 'Untagged MP3, WAV & Stems', included: true },
            { text: '10,000 distribution copies', included: true },
            { text: '1,000,000 audio/video streams', included: true },
            { text: '2 music videos', included: true },
            { text: 'Royalties split 50/50', included: true },
            { text: 'Live (for profit) performances', included: true },
            { text: 'Studio quality track stems', included: true },
            { text: 'Radio airplay', included: false },
            { text: 'YouTube Monetization', included: false },
        ],
        bestFor: 'Singles & EPs',
        isPopular: false,
        isDark: true,
        detailedInfo: {
            whoThisIsFor: 'The most popular license for semi-professional artists releasing music on streaming platforms like Spotify, Apple Music, Pandora, etc.',
            description: [
                'This license allows for up to 1,000,000 combined audio/video streams on all platforms.',
                'In addition to the single MP3 & WAV files, it also comes with studio-quality track stems, crucial for professional mixing and mastering purposes.',
                'Prefer to have no caps on streaming? Check out our Unlimited license instead.'
            ]
        }
    },
    {
        title: 'Unlimited',
        price: '$199',
        priceSubtitle: 'Per License',
        features: [
            { text: 'Untagged MP3, WAV & Stems', included: true },
            { text: 'Unlimited distribution copies', included: true },
            { text: 'Unlimited audio/video streams', included: true },
            { text: '2 music videos', included: true },
            { text: 'Royalties split 50/50', included: true },
            { text: 'Live (for profit) performances', included: true },
            { text: 'Studio quality track stems', included: true },
            { text: 'Radio airplay', included: true },
            { text: 'YouTube Monetization', included: true },
        ],
        bestFor: 'Albums & Pro Mixes',
        isPopular: true,
        isDark: false,
        detailedInfo: {
            whoThisIsFor: 'Unlock unlimited potential! This license imposes no restrictions on streams, plays, or sales and is ideal for artists confident their track will exceed the limitations of other licensing options.',
            description: [
                'Highly recommended for professional artists, especially those with a marketing budget for their music release.'
            ]
        }
    },
    {
        title: 'Unlimited Plus',
        price: '$599',
        priceSubtitle: 'Per License',
        features: [
            { text: 'Untagged MP3, WAV & Stems', included: true },
            { text: 'Unlimited distribution copies', included: true },
            { text: 'Unlimited audio/video streams', included: true },
            { text: 'Unlimited videos', included: true },
            { text: 'Royalties split 80/20', included: true },
            { text: 'Live (for profit) performances', included: true },
            { text: 'Studio quality track stems', included: true },
            { text: 'Radio airplay', included: true },
            { text: 'YouTube Monetization', included: true },
        ],
        bestFor: 'Major Releases & Labels',
        isPopular: false,
        isDark: true,
        detailedInfo: {
            whoThisIsFor: 'Unlock unlimited potential! This license removes all restrictions on streams, plays, social media videos and sales—perfect for artists ready to surpass the limits of standard licenses.',
            description: [
                'Ideal for professionals aiming to maximize royalty earnings, this license grants 80% of royalties to you, with only 20% retained by the producer (compared to the usual 50%).',
                'Highly recommended for pro artists, YouTubers, and content creators looking to reach a broader audience and increase their revenue.'
            ]
        }
    },
];

export const FAQ_ITEMS: FaqItem[] = [
    { question: 'What happens after I purchase a beat?', answer: 'You will receive an email instantly with download links for all your files. Make sure to check your spam folder if you don\'t see it.' },
    { question: 'What are "Tracked Out Stems"?', answer: 'Tracked out stems are the individual audio files for each instrument in the beat (e.g., kick, snare, piano). This gives your audio engineer full control over the mixing and mastering process.' },
    { question: 'Can I upgrade my license later?', answer: 'Yes, you can upgrade your license at any time by paying the difference. Just contact us with your original order details.' },
    { question: 'What does "royalty-free" mean?', answer: 'When you purchase a license, you do not have to pay me any future royalties from the profits you make with your song. The only exception is for publishing rights, which we share 50/50.' },
];
