# SoundCloud Integration Setup Guide

## Overview
Your Mad Mike Productions website now features **SoundCloud embeds** for professional beat playback. This is the industry standard for beat selling and provides:
- Professional waveform visualization
- Built-in player controls
- Mobile optimization
- Download protection (only tagged versions)
- Social sharing capabilities

---

## 🎵 How to Add Your Beats to SoundCloud

### Step 1: Create/Login to SoundCloud Account
1. Go to [soundcloud.com](https://soundcloud.com)
2. Create an account or login (use your Mad Mike Productions brand name)
3. Consider upgrading to **SoundCloud Pro** for:
   - Unlimited uploads
   - Advanced stats
   - Spotlight feature
   - Replace tracks without losing plays/likes

### Step 2: Prepare Your Beat Files
**IMPORTANT:** Upload **TAGGED/WATERMARKED** versions only!

#### Recommended Watermarking:
- Add a voice tag every 10-15 seconds (e.g., "Mad Mike Productions")
- Use a beat tag/producer tag sound
- This prevents theft while allowing preview

#### Audio Settings:
- Format: **WAV or high-quality MP3** (320kbps recommended)
- SoundCloud will transcode to streaming format
- Name your files clearly: `Beat Name - Mad Mike.wav`

### Step 3: Upload to SoundCloud
1. Click **"Upload"** in SoundCloud
2. Drag your beat file or click to browse
3. Fill in the metadata:
   - **Title:** Beat name (e.g., "Neon Dreams")
   - **Genre:** Select appropriate genre
   - **Tags:** Add relevant tags (trap, hip hop, instrumental, beats, etc.)
   - **Description:** Add license info and contact details
   - **Artwork:** Use your beat artwork (minimum 800x800px)

4. **Privacy Settings:**
   - Keep it **Public** if you want discoverability
   - Or set to **Private** but with link sharing enabled
   - ✅ Enable "Allow embedding" (IMPORTANT!)

5. Click **"Save"**

### Step 4: Get the Track URL
After uploading:
1. Go to your track page
2. Copy the URL from your browser
   - Format: `https://soundcloud.com/mad-mike-productions/neon-dreams`
3. This is what you'll use in the website

---

## 🔧 Adding SoundCloud URLs to Your Website

### Update the Beat Constants

Open `constants.ts` and replace the placeholder URLs with your real SoundCloud track URLs:

```typescript
// BEFORE (placeholder)
soundCloudUrl: 'https://soundcloud.com/YOUR_ACCOUNT/neon-dreams',

// AFTER (your real URL)
soundCloudUrl: 'https://soundcloud.com/mad-mike-productions/neon-dreams',
```

### Example for All 6 Beats:

```typescript
export const BEATS: Beat[] = [
  {
    id: 1,
    title: 'Neon Dreams',
    artist: 'Mad Mike',
    // ... other fields ...
    soundCloudUrl: 'https://soundcloud.com/mad-mike-productions/neon-dreams',
  },
  {
    id: 2,
    title: 'Midnight Drive',
    artist: 'Mad Mike',
    // ... other fields ...
    soundCloudUrl: 'https://soundcloud.com/mad-mike-productions/midnight-drive',
  },
  // ... continue for all beats
];
```

---

## 🎨 Customization Options

### Change Player Color
In `FeaturedBeats.tsx` and `BeatDetailPage.tsx`, you can change the player color:

```typescript
<SoundCloudEmbed 
  url={beat.soundCloudUrl} 
  height={166}
  color="fbbf24"  // Current: Amber
  // Try: "ff5500" (Orange), "00ff00" (Green), "0066ff" (Blue)
/>
```

### Player Height Options
- `height={166}` - Standard (current)
- `height={120}` - Compact
- `height={300}` - Large with artwork

---

## 📊 SoundCloud Pro Features (Optional Upgrade)

Consider upgrading for:
- **Unlimited uploads** (free tier: 3 hours total)
- **Advanced stats** (plays by country, referrers, etc.)
- **Spotlight** (promote specific tracks)
- **Replace files** (update beat without losing stats)
- **No ads** on your tracks
- **Schedule releases**

Cost: ~$12-16/month (varies by region)

---

## 🛡️ Best Practices for Beat Sellers

### 1. Always Use Tagged Versions
- Never upload untagged beats
- Add voice tag or producer tag every 10-15 seconds
- Consider adding a "DM for untagged version" in description

### 2. Optimize Track Description
Add to each beat's SoundCloud description:
```
🔥 Type Beat | Instrumental for Sale

BPM: 140
Key: C# Minor
Genre: Trap

💰 PURCHASE OPTIONS:
Basic Lease: $30 → [your website link]
Premium Lease: $80 → [your website link]
Exclusive Rights: $300 → [your website link]

📧 Contact: contact@madmikeproductions.com
🌐 Website: [your website URL]

#typebeat #instrumentals #beats #hiphop #trap
```

### 3. Use Consistent Branding
- Same profile picture across all platforms
- Consistent naming: "Mad Mike Productions"
- Professional banner image
- Link to your website in bio

### 4. Engage with Comments
- Reply to comments on your tracks
- Build relationships with artists
- Use comments feature to highlight beat sections

---

## 🚀 Going Live Checklist

- [ ] Create SoundCloud account as "Mad Mike Productions"
- [ ] Upload all beats (tagged versions only)
- [ ] Add proper metadata (title, genre, tags, artwork)
- [ ] Enable embedding on all tracks
- [ ] Copy all track URLs
- [ ] Update `constants.ts` with real URLs
- [ ] Test all players on the website
- [ ] Verify mobile playback
- [ ] Check that "Add to Cart" works with SoundCloud players
- [ ] Add website link to SoundCloud profile

---

## 🔍 Testing Your Setup

After adding URLs, test:
1. **Homepage** - Featured beats should show SoundCloud players
2. **Individual Beat Pages** - Each beat detail page should have player
3. **Mobile View** - Test on phone/tablet
4. **Add to Cart** - Verify purchasing flow works
5. **License Selection** - Test different license options

---

## 📝 Notes

- SoundCloud embeds are responsive and mobile-friendly
- Players work across all browsers
- No API key needed for basic embedding
- Players will show your SoundCloud branding
- Users can like/repost directly from embed (builds your following!)

---

## 🆘 Troubleshooting

**Player not showing?**
- Check if URL is correct format
- Verify track is not set to "Private - No embedding"
- Clear browser cache and refresh

**Player shows error?**
- Track might be deleted or made private
- Check SoundCloud track still exists
- Verify embedding is enabled in track settings

**Want to hide SoundCloud branding?**
- Not possible with free embed
- Consider SoundCloud Pro for more control
- Or use custom audio player (more complex)

---

## 💡 Alternative: Custom Audio Player

If you prefer NOT to use SoundCloud, you can:
1. Host audio files yourself (requires storage/CDN)
2. Use the built-in AudioPlayer (already in your codebase)
3. Integrate other services (Audiomack, Beatstars API)

Current setup uses fallback: if no `soundCloudUrl`, shows the built-in player button.

---

**Ready to upload your beats? Start with Step 1 above! 🎶**
