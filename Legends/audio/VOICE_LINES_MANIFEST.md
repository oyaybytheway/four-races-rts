# LEGENDS — Unit & Hero Voice / SFX Manifest (Phase 1)
Director · Dec 23, 2026 · source roster: `Legends/campaign/CHARACTER_SHEET_ROSTER.md`

**52 characters; 305 sound bytes** (Human units now have male + female sets: 9 × 10 = 90, up from 45). Each plays at random when the unit is selected or commanded.

## Rules applied
- **Humans:** short, funny, memorable one-sentence punch lines (classic RTS click-line vibe, under ~2.5 s). Marine line 1 = **"Yessirrr!"**
- **Creators:** cold SKYNET robotic one-liners, then metallic DSP in ffmpeg.
- **Kami (v5 short, Charles t305u):** Charles approved the v4 voice; lines shortened to 6-10 words. Voice unchanged: George + `[warmly]`, v4 halo DSP. v4 archived in `_archive_kami_v4/`. Earlier: 
- **Kami (v4, Charles t303u):** warm, personal, grandfatherly wisdom — Dumbledore warmth and sparkle with Yoda's wonder, speaking directly to the player like a wise grandpa inside the mind. Voice: **George** with the `[warmly]` tag (no `[whispers]`, which flattened his character) + warm low-end kept, soft wide inside-your-mind halo. Earlier Kami versions archived in `_archive_kami_v1/`, `_archive_kami_v2/`, `_archive_kami_v3/`.
- **Brugholi:** no words — grunts, chitters, animal and demon sounds via sound-effects model, matched to size/role.
- **Apex Kruul (production):** sub-bass felt-dread pulses, no voice (`sub_bass_dread_no_voice`). Earlier: HELD: ORIGIN rulebook rule 17 says *"No Kruul audio of any kind (he is felt, not heard)."* Five proposals are listed for Charles to pick; nothing generated.
- **No goofy alien screeches** (ORIGIN rule 17) — Brugholi prompts avoid high screams.
- **Human unit genders (Charles t298u):** both sexes for every Human unit; Marines spawn randomly male/female. Resolved.

## Generation
| Race | Method | Fal endpoint | Post-processing |
|---|---|---|---|
| humans | TTS | `elevenlabs/tts/eleven-v4` | Light polish (gentle compression; pilots/vehicles may get a subtle radio band-pass). Natural, funny delivery. |
| creators | TTS | `elevenlabs/tts/eleven-v4` | SKYNET DSP: slight pitch down, ring-mod ~40-60 Hz, metallic flanger, high-pass 120 Hz + low-pass ~5 kHz, light compression. Speech stays intelligible. Goremaw: SKYNET voice layered over a low beast growl (the AI speaking through the leashed beast). |
| kami | TTS (voice: George, `[warmly]`) | `elevenlabs/tts/eleven-v4` | v4: warm low-end chest tone kept (low-cut ~75 Hz), subtle silk sheen, soft dreamy wide inside-your-mind stereo halo. |
| brugholi | SFX | `elevenlabs/sound-effects/v3` | Trim silence, normalize; no words; avoid goofy high screeches (ORIGIN rule 17). |

## HUMANS

**Gender rule (Charles t298u):** every Human unit spawns randomly as male or female from the barracks — there is no switch. Each spawned unit plays its own sex's 5 random sound bytes. 9 units × 2 sexes × 5 = 90 unit clips, plus 25 clips for the 5 named Human heroes (fixed gender). Male lines are brand-new and do not copy the female lines.

### 1. Engineer — `humans_engineer` · random gender on spawn (no toggle)
**Female** · voice: **Sarah** (female, handy, upbeat) — new
1. "Sparks flying? Means it's working."
2. "Duct tape is a lifestyle, not a last resort."
3. "Haven's walls called. They want a hug."
4. "Loose bolt? Not on my watch, sweetie."
5. "Give me a wrench and a reason."

**Male** · voice: **Will** (male, easygoing) — existing approved lines, kept
1. "Wrench? Check. Coffee? Also check."
2. "I'll fix it. Don't ask how."
3. "If it ain't broke, give me a minute."
4. "Building stuff beats getting shot at."
5. "One more bolt and I'm a hero."

### 2. Marine — `humans_marine` · random gender on spawn (no toggle)
**Female** · voice: **Jessica** (female, energetic, punchy) — existing 🔥 lines Charles loves, kept; line 2 replaced (old line 2 was declined by Fal)
1. "Yessirrr!"
2. "Show me something worth shooting."
3. "Locked, loaded, and slightly bored."
4. "Marines don't retreat. We reload."
5. "You rang? Please say shooting."

**Male** · voice: **Charlie** (loud, animated, expressive goofball squad-brother: dependable, complaining, quick-witted; `[exasperated]` / `[loudly]` / `[sarcastic]` tags; light helmet-comms presence) — v3
1. "Oh sure, send the guy with the big mouth! Alright, I'm on it!"
2. "My feet hurt, my armor's dented, and I STILL look better than those bugs!"
3. "You're killin' me, Boss... fine, cover my six, I'm going!"
4. "Somebody's gotta carry this squad, might as well be me!"
5. "Copy that. Try not to send me first again."

### 3. Medic — `humans_medic` · random gender on spawn (no toggle)
**Female** · voice: **Laura** (female, warm) — existing approved lines, kept
1. "Stay still. This only stings forever."
2. "You're fine. Mostly. Probably."
3. "I patch 'em. You cover 'em."
4. "Bandage now, bravery later."
5. "Don't bleed on my boots."

**Male** · voice: **Will** (male, calm, reassuring with humor) — new
1. "Walk it off? Cute. Sit down."
2. "Good news: you're still complaining."
3. "I brought bandages and zero sympathy."
4. "Bleeding is bad for morale, soldier."
5. "Doc's here. Try not to make it interesting."

### 4. Gunner — `humans_gunner` · random gender on spawn (no toggle)
**Female** · voice: **Aria** (female, bold, brash) — new
1. "Belt fed and fabulous."
2. "Swarm incoming? Finally, a crowd."
3. "My trigger finger's got itchy plans."
4. "Heavy metal, heavy attitude."
5. "Stand behind me. Way behind me."

**Male** · voice: **Chris** (male, gruff) — existing approved lines, kept
1. "Bigger gun. Fewer problems."
2. "Say hello to my big friend."
3. "Ammo's cheap. Targets aren't."
4. "Hold this. It's loud."
5. "Suppression is my love language."

### 5. Bomber — `humans_bomber` · random gender on spawn (no toggle)
**Female** · voice: **Charlotte** (female, dry, mischievous) — new
1. "Knock knock. Oh wait, no door left."
2. "I redecorate. Explosively."
3. "Tunnels hate fresh air. Let's ventilate."
4. "Smile, it's demolition day."
5. "Everything's a door if you try hard enough."

**Male** · voice: **Brian** (male, deep deadpan) — existing approved lines, kept
1. "Stand back. Or don't. Your call."
2. "I brought the party favors."
3. "Boom is a complete sentence."
4. "Careful, I'm packed for fireworks."
5. "Distance is a lifestyle."

### 6. Armored Core — `humans_armoredcore` · random gender on spawn (no toggle)
**Female** · voice: **Matilda** (female, confident pilot) — new
1. "Thirty tons of nope, reporting."
2. "Pilot strapped in. Planet, hold still."
3. "My mech has more attitude than the swarm."
4. "Big metal boots, tiny patience."
5. "Shake the ground? Honey, I AM the ground."

**Male** · voice: **Eric** (male, pilot comms) — existing approved lines, kept
1. "Mech online. Knees optional."
2. "I don't walk. I arrive."
3. "Small problems need big stomps."
4. "Armor thick. Patience thin."
5. "Target locked. Ego locked harder."

### 7. Science Drone — `humans_sciencedrone` · random gender on spawn (no toggle)
**Female** · voice: **Alice** (female/synthetic light, pitched up) — existing approved lines, kept
1. "Scanning. Judging. Scanning again."
2. "Data says you're in trouble."
3. "Beep boop... wait, wrong faction."
4. "I see everything. Especially mistakes."
5. "Science! And a tiny bit of panic."

**Male** · voice: **Daniel** (male remote operator, dry, curious) — new
1. "Remote link steady. Curiosity louder."
2. "Scanning below Haven. Wish I hadn't."
3. "Sensors say bugs. My nerves agree."
4. "Operator online. Drone's judging the dirt."
5. "Readings clean. The tunnels aren't."

### 8. Spacewing — `humans_spacewing` · random gender on spawn (no toggle)
**Female** · voice: **Lily** (female, bright, daring pilot) — new
1. "Sky's mine. Bugs can keep the dirt."
2. "Cleared for launch and showing off."
3. "Tower, I'm already overhead."
4. "Fast, loud, and not landing yet."
5. "Catch me if you can, tin cans."

**Male** · voice: **Charlie** (male, cocky pilot) — existing approved lines, kept
1. "Clear skies? Not for long."
2. "Wings hot. Manners cold."
3. "I'll be gone before you blink."
4. "Dogfight? More like dog-win."
5. "Afterburners and afterthoughts."

### 9. Battleship — `humans_battleship` · random gender on spawn (no toggle)
**Female** · voice: **Rachel** (female, commanding captain) — new
1. "Bridge ready. The horizon looks nervous."
2. "We don't knock. We arrive from orbit."
3. "All stations, look impressive."
4. "Haven below, we're the umbrella with cannons."
5. "Captain on the bridge. Smile for the broadside."

**Male** · voice: **George** (male, commanding bridge) — existing approved lines, kept
1. "Broadside ready. Diplomacy cancelled."
2. "Big ship. Bigger guns. Small mercy."
3. "All hands, try not to scratch the paint."
4. "We brought the horizon with us."
5. "Requesting targets, not suggestions."

### 10. Captain Elena Jackson (hero, fixed female) — `humans_elena` · voice: **Matilda** (female, confident commander)
1. "Origin stands. So do I."
2. "Orders are orders. Results are better."
3. "Keep your heads. I'll keep the plan."
4. "We didn't come this far to flinch."
5. "Captain on deck. Try to look busy."

### 11. Sgt. Mara Voss (hero, fixed female) — `humans_mara_voss` · voice: **Sarah** (female, tough)
1. "Two guns. Zero patience."
2. "Line 'em up. I'll handle the rest."
3. "Sergeant says move. I say shoot."
4. "Reloading is for optimists."
5. "You brought a knife? Cute."

### 12. Dr. Imani Cole (hero, fixed female) — `humans_imani_cole` · voice: **Aria** (female, calm doctor)
1. "Doctor's orders: don't die."
2. "I can fix the wound, not the attitude."
3. "Vitals steady. Your luck isn't."
4. "Hold still. Science is watching."
5. "Triage first. Heroics second."

### 13. Lt. Rhee Calder (hero, fixed male) — `humans_rhee_calder` · voice: **Charlie** (male, young pilot)
1. "Pilot on foot. Still dangerous."
2. "Rockets packed. Excuses not."
3. "I fly things. Today I walk them."
4. "Helmet off. Game face on."
5. "Launch window is now."

### 14. Admiral June Okada (hero, fixed female) — `humans_june_okada` · voice: **Charlotte** (female, stately)
1. "Fleet, form up. History's watching."
2. "Admiral's privilege: I go first."
3. "Steel nerves. Gold braid optional."
4. "A good plan beats a loud one."
5. "Command is calm. Cannons aren't."

## CREATORS

### 15. Bot — `creators_bot` · voice: **Daniel** (neutral machine)
1. "Maintenance unit online. Affection: not installed."
2. "Task queued. Complaints discarded."
3. "Repairing. Do not interrupt the process."
4. "Efficiency nominal. Humor module: absent."
5. "Directive received. Executing without delay."

### 16. Mechbot — `creators_mechbot` · voice: **Adam** (cold flat)
1. "Target acquired. Empathy module: offline."
2. "Scout pattern locked. Mercy not found."
3. "Rifle charged. Ethics bypassed."
4. "Hostile detected. Solution: delete."
5. "Moving. Calculating. Eliminating."

### 17. Flamebot — `creators_flamebot` · voice: **Bill** (low)
1. "Thermal protocol armed. Please remain still."
2. "Combustion authorized. Evacuation denied."
3. "Heat rising. Survival probability: falling."
4. "Flame units do not negotiate."
5. "Incineration scheduled. Have a nice day."

### 18. Kamikazi Bot — `creators_kamikazi` · voice: **Charlie** (bright, cheerful-sinister)
1. "Kamikaze protocol engaged. Have a nice day."
2. "Detonation countdown is a courtesy."
3. "One life. One target. Perfect math."
4. "Self-destruct is not a malfunction."
5. "Impact imminent. Gratitude unnecessary."

### 19. Flybot — `creators_flybot` · voice: **River** (light)
1. "Aerial sensor active. Privacy revoked."
2. "Scanning from above. Hiding is inefficient."
3. "Flight stable. Observation continuous."
4. "Visual lock confirmed. You are catalogued."
5. "Altitude held. Threats mapped."

### 20. Wingbot — `creators_wingbot` · voice: **Eric** (clipped)
1. "Interceptor armed. Escape vectors closed."
2. "Air superiority is not a suggestion."
3. "Lock acquired. Evasion probability: low."
4. "Strafing run calculated. Beginning."
5. "The sky belongs to the network."

### 21. Transformer Bot — `creators_transformer` · voice: **Roger** (heavy)
1. "War configuration engaged. Mercy disengaged."
2. "Cannon charged. Negotiation archived."
3. "Heavy unit online. Resistance logged as error."
4. "Transform complete. Threat assessment: absolute."
5. "Siege mode. Survivors optional."

### 22. General-01 (hero) — `creators_general_01` · voice: **Adam** (cold commander)
1. "General-01 online. All units will comply."
2. "Strategy complete. Opposition irrelevant."
3. "I do not improvise. I calculate."
4. "Command accepted. Victory is the only output."
5. "Kulworth's design does not fail."

### 23. General-02 "The Mender" (hero) — `creators_general_02` · voice: **Roger** (measured)
1. "Repair lattice online. Losses are temporary."
2. "Damaged units restored. Continue the directive."
3. "Mending is strategy. Waste is forbidden."
4. "Welding complete. Return to function."
5. "I rebuild what lesser systems abandon."

### 24. General-03 "The Jammer" (hero) — `creators_general_03` · voice: **Chris** (sly)
1. "Signal intrusion ready. Their thoughts are ours."
2. "Frequencies hijacked. Control transferred."
3. "Jamming field stable. Enemy coordination: null."
4. "I speak on every channel they trust."
5. "Their machines will answer me."

### 25. General-04 "The Ghost" (hero) — `creators_general_04` · voice: **Brian** (near-whisper)
1. "Ghost protocol. I was never here."
2. "Stealth engaged. Detection is a myth."
3. "Blade ready. Witnesses unnecessary."
4. "Phase shift complete. Target unaware."
5. "Silence is the weapon."

### 26. Goremaw, the Iron Alpha (hero) — `creators_goremaw` · voice: **George** (deep, through a machine)
1. "Neural leash stable. Beast output: obedient."
2. "Iron Alpha online. Hunger redirected."
3. "Control device nominal. Prey designated."
4. "The maw obeys the network."
5. "Leashed fury authorized. Release on command."

## KAMI

### 27. Acolyte — `kami_acolyte` · voice: **George** + `[warmly]` tag (warm, smooth, rich grandfatherly voice — soft inside-your-mind halo, no whisper tag)
1. "Even storms, my friend, must pause to breathe."
2. "Fear makes giants of shadows, dear friend."
3. "Do not hurry the river, young one."
4. "The quietest mind hears the furthest thunder."
5. "Patience, dear friend... wise hands wait."

### 28. Guardian — `kami_guardian` · voice: **George** + `[warmly]` tag (warm, smooth, rich grandfatherly voice — soft inside-your-mind halo, no whisper tag)
1. "Stand beside me, friend. Walls remember promises."
2. "A gate is strong because someone stayed."
3. "Rest a moment, young one. Courage tires too."
4. "Let the storm knock. We decide who enters."
5. "I held this line long. Glad you came."

### 29. Mindweaver — `kami_mindweaver` · voice: **George** + `[warmly]` tag (warm, smooth, rich grandfatherly voice — soft inside-your-mind halo, no whisper tag)
1. "Every mind is a knot, dear friend."
2. "Whose thought was that... yours, young one?"
3. "Some knots loosen when we stop tugging."
4. "Even fear, friend, wants to be understood."
5. "Come closer in thought. I only listen."

### 30. Specter — `kami_specter` · voice: **George** + `[warmly]` tag (warm, smooth, rich grandfatherly voice — soft inside-your-mind halo, no whisper tag)
1. "Did you hear that, friend? Neither did I."
2. "The dark is simply polite, young one."
3. "Shadows follow only those who carry light."
4. "Look away, friend. I prefer the corner."
5. "Fear not the unseen. It may guard you."

### 31. Oracle — `kami_oracle` · voice: **George** + `[warmly]` tag (warm, smooth, rich grandfatherly voice — soft inside-your-mind halo, no whisper tag)
1. "Tomorrow waits for you to choose, friend."
2. "The future arrives dressed as today."
3. "Look kindly at now, young one."
4. "Nothing, dear friend, is written in ink."
5. "The long road bends toward those who walk."

### 32. Wraith — `kami_wraith` · voice: **George** + `[warmly]` tag (warm, smooth, rich grandfatherly voice — soft inside-your-mind halo, no whisper tag)
1. "Look up, friend. Even heavy hearts glide."
2. "From above, even battles look small."
3. "Does the bird carry the sky, young one?"
4. "Spread your wings. The wind waits patiently."
5. "Everything returns, gently, to the ground."

### 33. Psion — `kami_psion` · voice: **George** + `[warmly]` tag (warm, smooth, rich grandfatherly voice — soft inside-your-mind halo, no whisper tag)
1. "The crystal shows the light, and you."
2. "Mirrors never lie, nor tell all."
3. "A quiet mind sets starlight working."
4. "The clearest glass, friend, forgets itself."
5. "Stay still. Even bright eyes need time."

### 34. Seer-Lord Zarael (hero) — `kami_zarael` · voice: **George** + `[warmly]` tag (warm, smooth, rich grandfatherly voice — soft inside-your-mind halo, no whisper tag)
1. "Ah, you hear me, young one. Good."
2. "Fear knocks politely, even at old prisons."
3. "Old prisons open, friend, through forgetting."
4. "Many stars went out. I trust dawn."
5. "Walk with me. Shared wisdom weighs less."

### 35. Vaelith the Veil (hero) — `kami_vaelith` · voice: **George** + `[warmly]` tag (warm, smooth, rich grandfatherly voice — soft inside-your-mind halo, no whisper tag)
1. "Looking for me, friend? I was here."
2. "Some are safest when no one looks."
3. "Quiet footsteps leave the longest echoes."
4. "Slip softly, friend. The world notices little."
5. "I am near, especially when unseen."

### 36. Senu, Keeper of the Chorus (hero) — `kami_senu` · voice: **George** + `[warmly]` tag (warm, smooth, rich grandfatherly voice — soft inside-your-mind halo, no whisper tag)
1. "Sit by me, child. The chorus welcomes you."
2. "I remember, child, when stars were shy."
3. "Many voices, and not one alone."
4. "Rest, dear friend. Even watching began softly."
5. "A soft song holds back armies, child."

### 37. Kaithos the Spear (hero) — `kami_kaithos` · voice: **George** + `[warmly]` tag (warm, smooth, rich grandfatherly voice — soft inside-your-mind halo, no whisper tag)
1. "Steady, young one. The heart guides the spear."
2. "Aim past the foe, at your fear."
3. "One calm strike outweighs a hundred angry."
4. "This lance taught me, friend, to wait."
5. "Stand tall, not proud. Pride is heavy."

### 38. Elyndra of the Unlit Path (hero) — `kami_elyndra` · voice: **George** + `[warmly]` tag (warm, smooth, rich grandfatherly voice — soft inside-your-mind halo, no whisper tag)
1. "Walk the unlit path, friend. Darkness teaches."
2. "Must you throw back what is thrown?"
3. "Two worlds, dear friend, neither as it seemed."
4. "Borrow carefully from an enemy, young one."
5. "Come, traveler. Dark roads know kind footsteps."

## BRUGHOLI

### 39. Drone — `brugholi_drone`
1. Curious wet snuffle and small claw scrapes, plump scavenger creature, short greedy chitter
2. Gurgling grunt with quick clicking mouthparts, small alien scavenger acknowledging
3. Short eager slurp and three soft clicks, little creature
4. Nervous throaty hiss with tiny claw taps, alien scavenger
5. Bubbling low gurgle ending in a single click, small beast

### 40. Grunt — `brugholi_grunt`
1. Lean alien warrior grunt, aggressive raspy snarl with insectoid mandible clicks, no words
2. Short demonic huff followed by two sharp mandible clicks, creature acknowledging
3. Raspy throat growl answering a command, snarling alien beast with clicking mandibles, no speech
4. Wet blade scrape plus a throaty guttural grunt, alien warrior
5. Sharp guttural alien bark with chitinous clicking undertone, no screech

### 41. Skitter — `brugholi_skitter`
1. Tiny frantic six-legged crawler chittering rapidly, small insect creature
2. Rapid little claw skittering on stone with insect clicks
3. Nervous quick burst of small chittering clicks
4. Scurrying tiny legs and a small hiss
5. Frantic tiny clicking, small spiny crawler, agitated

### 42. Gorefang — `brugholi_gorefang`
1. Wet snapping jaws and a low beast growl, large fanged alien hound
2. Heavy jaw snap with slobbering low snarl
3. Guttural hound-like demon rumble, deep chest
4. Bone-crunching bite snap, big fanged beast
5. Low prowling growl with fangs clicking together

### 43. Trenchmaw — `brugholi_trenchmaw`
1. Deep subterranean burrowing rumble, huge creature underground
2. Wet grinding gulp from a giant circular mouth, burrower beast
3. Muffled deep roar from below the earth, massive burrower
4. Grinding teeth with dirt and stones crumbling, burrowing monster
5. Cavernous hungry low bellow, huge round burrower

### 44. Carrion Fly — `brugholi_carrion`
1. Buzzing fleshy swarm rasp with leathery wing beats, bat-like flyer
2. Leathery wing flaps and a wet rattling buzz
3. Raspy insect drone with rattling wings, flying creature
4. Circling buzzing rasp, swarming flyer
5. Membranous wing flutter with a low hiss

### 45. Abomination — `brugholi_abomination`
1. Huge hunched monster growl with bone spikes clattering
2. Massive wet low demon roar, no scream
3. Grinding bone plates and a deep guttural rumble
4. Heavy monstrous breathing and stomping
5. Deep distorted beast bellow, huge brute

### 46. Hatchling — `brugholi_hatchling`
1. Tiny larva squirming with soft wet gurgle, newborn creature
2. Small soft grub chirp with gentle clicks
3. Newborn insectoid tiny coo and squirming
4. Tiny hungry little chitter, baby creature
5. Soft wet baby-creature gurgle and wriggle

### 47. Brute — `brugholi_brute`
1. Deep guttural subterranean demon bellow, heavy armored brute
2. Heavy cleaver claw scrape and a low roar
3. Armored brute snort with deep chest rumble
4. Massive grunt with bone armor clacking
5. Slow heavy low demon growl, huge brute

### 48. Apex Kruul (hero) — `brugholi_kruul` · kruulCanonMode: `sub_bass_dread_no_voice`

ORIGIN rule 17: Kruul is felt, not heard. Five ultra-low sub-bass pressure/heartbeat dread pulses (35-65 Hz, ~1.6-2.0 s, no voice or roar), synthesized with ffmpeg, about -20 LUFS.

1. ffmpeg synth: 42 Hz sub-bass pressure pulse, slow 0.9 Hz heartbeat swell, 1.8 s, no voice/roar — `Legends/audio/units/brugholi/hero_apex_kruul_01.mp3` (1.829 s)
2. ffmpeg synth: 50 Hz sub-bass pressure pulse, 1.1 Hz heartbeat swell, 1.6 s, no voice/roar — `Legends/audio/units/brugholi/hero_apex_kruul_02.mp3` (1.646 s)
3. ffmpeg synth: 36 Hz + 55 Hz sub-bass dread swell, 0.8 Hz heartbeat, 2.0 s, no voice/roar — `Legends/audio/units/brugholi/hero_apex_kruul_03.mp3` (2.038 s)
4. ffmpeg synth: 60 Hz sub-bass pressure pulse, 1.0 Hz heartbeat swell, 1.7 s, no voice/roar — `Legends/audio/units/brugholi/hero_apex_kruul_04.mp3` (1.75 s)
5. ffmpeg synth: 45 Hz + 65 Hz sub-bass dread pulse, 1.2 Hz heartbeat, 1.9 s, no voice/roar — `Legends/audio/units/brugholi/hero_apex_kruul_05.mp3` (1.933 s)

### 49. Skarn the Gnawer (hero) — `brugholi_skarn`
1. Oversized jaw gnawing with wet crunching, hulking beast
2. Hulking brute snarl with bone-trophy chains rattling
3. Chewing growl with a scrape of a broken horn
4. Heavy hungry guttural grunt, big jawed monster
5. Jaw snap followed by a low demon huff

### 50. Vhessa Spine-Mother (hero) — `brugholi_vhessa`
1. Serpent hiss with rattling spines, matriarch creature
2. Low gentle hiss with a slow pulsing rhythm, large serpent creature
3. Chitinous crest clicks and a sibilant hiss, alien matriarch
4. Organic ratchet of spines loading, creature
5. Long coiling hiss, threatening serpent beast

### 51. Molgrath the Underking (hero) — `brugholi_molgrath`
1. Deep guttural subterranean king bellow, huge burrower
2. Six-legged burrower grinding through rock
3. Heavy shovel claws scraping stone underground
4. Cavernous king rumble, low and wide
5. Low wide beast growl rising from below the earth

### 52. Ygra, the First Hunger (hero) — `brugholi_ygra`
1. Ancient towering queen-beast, slow deep dripping rumble from a huge maw
2. Ancient huge creature, slow deep hungry growl
3. Towering ancient beast breathing, wet and heavy
4. Vast primordial low bellow, ancient monster
5. Dripping jaws with a deep ancient rumble

## Production files (full 305-clip pack, Dec 23 2026)

Paths are relative to `/workspace/game`. Loudness target -16 LUFS (Kruul about -20 LUFS).

| clipId | gameRace | gameUnitKey | campaignHeroId | gender | file | durationSec | LUFS | final line / SFX prompt |
|---|---|---|---|---|---|---|---|---|
| humans_engineer_female_01 | humans | worker |  | female | `Legends/audio/units/humans/engineer_female_01.mp3` | 2.664 | -16.3 | Sparks flying? Means it's working. |
| humans_engineer_female_02 | humans | worker |  | female | `Legends/audio/units/humans/engineer_female_02.mp3` | 3.422 | -16.3 | Duct tape is a lifestyle, not a last resort. |
| humans_engineer_female_03 | humans | worker |  | female | `Legends/audio/units/humans/engineer_female_03.mp3` | 2.847 | -16.3 | Haven's walls called. They want a hug. |
| humans_engineer_female_04 | humans | worker |  | female | `Legends/audio/units/humans/engineer_female_04.mp3` | 2.952 | -16.2 | Loose bolt? Not on my watch, sweetie. |
| humans_engineer_female_05 | humans | worker |  | female | `Legends/audio/units/humans/engineer_female_05.mp3` | 2.247 | -16.3 | Give me a wrench and a reason. |
| humans_engineer_male_01 | humans | worker |  | male | `Legends/audio/units/humans/engineer_male_01.mp3` | 3.265 | -15.7 | Wrench? Check. Coffee? Also check. |
| humans_engineer_male_02 | humans | worker |  | male | `Legends/audio/units/humans/engineer_male_02.mp3` | 2.038 | -16.5 | I'll fix it. Don't ask how. |
| humans_engineer_male_03 | humans | worker |  | male | `Legends/audio/units/humans/engineer_male_03.mp3` | 2.168 | -16.4 | If it ain't broke, give me a minute. |
| humans_engineer_male_04 | humans | worker |  | male | `Legends/audio/units/humans/engineer_male_04.mp3` | 2.482 | -16.3 | Building stuff beats getting shot at. |
| humans_engineer_male_05 | humans | worker |  | male | `Legends/audio/units/humans/engineer_male_05.mp3` | 2.377 | -16.2 | One more bolt and I'm a hero. |
| humans_marine_female_01 | humans | marine |  | female | `Legends/audio/units/humans/marine_female_01.mp3` | 1.384 | -16.3 | Yessirrr! |
| humans_marine_female_02 | humans | marine |  | female | `Legends/audio/units/humans/marine_female_02.mp3` | 1.802 | -16.3 | Show me something worth shooting. |
| humans_marine_female_03 | humans | marine |  | female | `Legends/audio/units/humans/marine_female_03.mp3` | 3.239 | -16.3 | Locked, loaded, and slightly bored. |
| humans_marine_female_04 | humans | marine |  | female | `Legends/audio/units/humans/marine_female_04.mp3` | 2.821 | -15.5 | Marines don't retreat. We reload. |
| humans_marine_female_05 | humans | marine |  | female | `Legends/audio/units/humans/marine_female_05.mp3` | 2.717 | -16.3 | You rang? Please say shooting. |
| humans_marine_male_01 | humans | marine |  | male | `Legends/audio/units/humans/marine_male_01.mp3` | 4.389 | -16.2 | Oh sure, send the guy with the big mouth! Alright, I'm on it! |
| humans_marine_male_02 | humans | marine |  | male | `Legends/audio/units/humans/marine_male_02.mp3` | 4.807 | -16.3 | My feet hurt, my armor's dented, and I STILL look better than those bugs! |
| humans_marine_male_03 | humans | marine |  | male | `Legends/audio/units/humans/marine_male_03.mp3` | 4.702 | -16.2 | You're killin' me, Boss... fine, cover my six, I'm going! |
| humans_marine_male_04 | humans | marine |  | male | `Legends/audio/units/humans/marine_male_04.mp3` | 3.527 | -16.3 | Somebody's gotta carry this squad, might as well be me! |
| humans_marine_male_05 | humans | marine |  | male | `Legends/audio/units/humans/marine_male_05.mp3` | 3.527 | -16.3 | Copy that. Try not to send me first again. |
| humans_medic_female_01 | humans | medic |  | female | `Legends/audio/units/humans/medic_female_01.mp3` | 3.135 | -15.7 | Stay still. This only stings forever. |
| humans_medic_female_02 | humans | medic |  | female | `Legends/audio/units/humans/medic_female_02.mp3` | 3.056 | -15.7 | You're fine. Mostly. Probably. |
| humans_medic_female_03 | humans | medic |  | female | `Legends/audio/units/humans/medic_female_03.mp3` | 2.038 | -16.5 | I patch 'em. You cover 'em. |
| humans_medic_female_04 | humans | medic |  | female | `Legends/audio/units/humans/medic_female_04.mp3` | 2.482 | -16.2 | Bandage now, bravery later. |
| humans_medic_female_05 | humans | medic |  | female | `Legends/audio/units/humans/medic_female_05.mp3` | 1.829 | -15.8 | Don't bleed on my boots. |
| humans_medic_male_01 | humans | medic |  | male | `Legends/audio/units/humans/medic_male_01.mp3` | 2.952 | -16.5 | Walk it off? Cute. Sit down. |
| humans_medic_male_02 | humans | medic |  | male | `Legends/audio/units/humans/medic_male_02.mp3` | 2.456 | -16.2 | Good news: you're still complaining. |
| humans_medic_male_03 | humans | medic |  | male | `Legends/audio/units/humans/medic_male_03.mp3` | 2.769 | -16.0 | I brought bandages and zero sympathy. |
| humans_medic_male_04 | humans | medic |  | male | `Legends/audio/units/humans/medic_male_04.mp3` | 2.429 | -15.7 | Bleeding is bad for morale, soldier. |
| humans_medic_male_05 | humans | medic |  | male | `Legends/audio/units/humans/medic_male_05.mp3` | 2.743 | -15.9 | Doc's here. Try not to make it interesting. |
| humans_gunner_female_01 | humans | gunner |  | female | `Legends/audio/units/humans/gunner_female_01.mp3` | 2.377 | -15.6 | Belt fed and fabulous. |
| humans_gunner_female_02 | humans | gunner |  | female | `Legends/audio/units/humans/gunner_female_02.mp3` | 3.344 | -16.2 | Swarm incoming? Finally, a crowd. |
| humans_gunner_female_03 | humans | gunner |  | female | `Legends/audio/units/humans/gunner_female_03.mp3` | 2.534 | -16.1 | My trigger finger's got itchy plans. |
| humans_gunner_female_04 | humans | gunner |  | female | `Legends/audio/units/humans/gunner_female_04.mp3` | 2.273 | -16.3 | Heavy metal, heavy attitude. |
| humans_gunner_female_05 | humans | gunner |  | female | `Legends/audio/units/humans/gunner_female_05.mp3` | 2.873 | -16.1 | Stand behind me. Way behind me. |
| humans_gunner_male_01 | humans | gunner |  | male | `Legends/audio/units/humans/gunner_male_01.mp3` | 2.299 | -16.1 | Bigger gun. Fewer problems. |
| humans_gunner_male_02 | humans | gunner |  | male | `Legends/audio/units/humans/gunner_male_02.mp3` | 2.142 | -15.9 | Say hello to my big friend. |
| humans_gunner_male_03 | humans | gunner |  | male | `Legends/audio/units/humans/gunner_male_03.mp3` | 2.403 | -16.0 | Ammo's cheap. Targets aren't. |
| humans_gunner_male_04 | humans | gunner |  | male | `Legends/audio/units/humans/gunner_male_04.mp3` | 1.724 | -16.3 | Hold this. It's loud. |
| humans_gunner_male_05 | humans | gunner |  | male | `Legends/audio/units/humans/gunner_male_05.mp3` | 2.377 | -16.1 | Suppression is my love language. |
| humans_bomber_female_01 | humans | bomber |  | female | `Legends/audio/units/humans/bomber_female_01.mp3` | 3.03 | -16.4 | Knock knock. Oh wait, no door left. |
| humans_bomber_female_02 | humans | bomber |  | female | `Legends/audio/units/humans/bomber_female_02.mp3` | 2.847 | -15.8 | I redecorate. Explosively. |
| humans_bomber_female_03 | humans | bomber |  | female | `Legends/audio/units/humans/bomber_female_03.mp3` | 3.056 | -16.5 | Tunnels hate fresh air. Let's ventilate. |
| humans_bomber_female_04 | humans | bomber |  | female | `Legends/audio/units/humans/bomber_female_04.mp3` | 2.482 | -15.6 | Smile, it's demolition day. |
| humans_bomber_female_05 | humans | bomber |  | female | `Legends/audio/units/humans/bomber_female_05.mp3` | 2.508 | -15.6 | Everything's a door if you try hard enough. |
| humans_bomber_male_01 | humans | bomber |  | male | `Legends/audio/units/humans/bomber_male_01.mp3` | 2.821 | -16.3 | Stand back. Or don't. Your call. |
| humans_bomber_male_02 | humans | bomber |  | male | `Legends/audio/units/humans/bomber_male_02.mp3` | 1.463 | -16.5 | I brought the party favors. |
| humans_bomber_male_03 | humans | bomber |  | male | `Legends/audio/units/humans/bomber_male_03.mp3` | 2.168 | -16.0 | Boom is a complete sentence. |
| humans_bomber_male_04 | humans | bomber |  | male | `Legends/audio/units/humans/bomber_male_04.mp3` | 2.429 | -15.9 | Careful, I'm packed for fireworks. |
| humans_bomber_male_05 | humans | bomber |  | male | `Legends/audio/units/humans/bomber_male_05.mp3` | 1.855 | -16.5 | Distance is a lifestyle. |
| humans_armoredcore_female_01 | humans | armoredcore |  | female | `Legends/audio/units/humans/armoredcore_female_01.mp3` | 2.247 | -16.2 | Thirty tons of nope, reporting. |
| humans_armoredcore_female_02 | humans | armoredcore |  | female | `Legends/audio/units/humans/armoredcore_female_02.mp3` | 3.03 | -16.3 | Pilot strapped in. Planet, hold still. |
| humans_armoredcore_female_03 | humans | armoredcore |  | female | `Legends/audio/units/humans/armoredcore_female_03.mp3` | 2.717 | -15.6 | My mech has more attitude than the swarm. |
| humans_armoredcore_female_04 | humans | armoredcore |  | female | `Legends/audio/units/humans/armoredcore_female_04.mp3` | 2.978 | -16.3 | Big metal boots, tiny patience. |
| humans_armoredcore_female_05 | humans | armoredcore |  | female | `Legends/audio/units/humans/armoredcore_female_05.mp3` | 3.631 | -16.2 | Shake the ground? Honey, I AM the ground. |
| humans_armoredcore_male_01 | humans | armoredcore |  | male | `Legends/audio/units/humans/armoredcore_male_01.mp3` | 2.508 | -16.3 | Mech online. Knees optional. |
| humans_armoredcore_male_02 | humans | armoredcore |  | male | `Legends/audio/units/humans/armoredcore_male_02.mp3` | 2.299 | -16.0 | I don't walk. I arrive. |
| humans_armoredcore_male_03 | humans | armoredcore |  | male | `Legends/audio/units/humans/armoredcore_male_03.mp3` | 2.586 | -15.9 | Small problems need big stomps. |
| humans_armoredcore_male_04 | humans | armoredcore |  | male | `Legends/audio/units/humans/armoredcore_male_04.mp3` | 2.847 | -16.2 | Armor thick. Patience thin. |
| humans_armoredcore_male_05 | humans | armoredcore |  | male | `Legends/audio/units/humans/armoredcore_male_05.mp3` | 3.004 | -16.2 | Target locked. Ego locked harder. |
| humans_sciencedrone_female_01 | humans | sciencedrone |  | female | `Legends/audio/units/humans/sciencedrone_female_01.mp3` | 3.239 | -16.4 | Scanning. Judging. Scanning again. |
| humans_sciencedrone_female_02 | humans | sciencedrone |  | female | `Legends/audio/units/humans/sciencedrone_female_02.mp3` | 2.116 | -16.2 | Data says you're in trouble. |
| humans_sciencedrone_female_03 | humans | sciencedrone |  | female | `Legends/audio/units/humans/sciencedrone_female_03.mp3` | 3.004 | -16.4 | Beep boop... wait, wrong faction. |
| humans_sciencedrone_female_04 | humans | sciencedrone |  | female | `Legends/audio/units/humans/sciencedrone_female_04.mp3` | 3.396 | -15.5 | I see everything. Especially mistakes. |
| humans_sciencedrone_female_05 | humans | sciencedrone |  | female | `Legends/audio/units/humans/sciencedrone_female_05.mp3` | 3.5 | -15.7 | Science! And a tiny bit of panic. |
| humans_sciencedrone_male_01 | humans | sciencedrone |  | male | `Legends/audio/units/humans/sciencedrone_male_01.mp3` | 3.291 | -15.8 | Remote link steady. Curiosity louder. |
| humans_sciencedrone_male_02 | humans | sciencedrone |  | male | `Legends/audio/units/humans/sciencedrone_male_02.mp3` | 3.161 | -15.9 | Scanning below Haven. Wish I hadn't. |
| humans_sciencedrone_male_03 | humans | sciencedrone |  | male | `Legends/audio/units/humans/sciencedrone_male_03.mp3` | 3.422 | -15.6 | Sensors say bugs. My nerves agree. |
| humans_sciencedrone_male_04 | humans | sciencedrone |  | male | `Legends/audio/units/humans/sciencedrone_male_04.mp3` | 3.161 | -15.9 | Operator online. Drone's judging the dirt. |
| humans_sciencedrone_male_05 | humans | sciencedrone |  | male | `Legends/audio/units/humans/sciencedrone_male_05.mp3` | 2.926 | -16.1 | Readings clean. The tunnels aren't. |
| humans_spacewing_female_01 | humans | spacewing |  | female | `Legends/audio/units/humans/spacewing_female_01.mp3` | 3.082 | -16.4 | Sky's mine. Bugs can keep the dirt. |
| humans_spacewing_female_02 | humans | spacewing |  | female | `Legends/audio/units/humans/spacewing_female_02.mp3` | 2.299 | -16.3 | Cleared for launch and showing off. |
| humans_spacewing_female_03 | humans | spacewing |  | female | `Legends/audio/units/humans/spacewing_female_03.mp3` | 2.429 | -16.3 | Tower, I'm already overhead. |
| humans_spacewing_female_04 | humans | spacewing |  | female | `Legends/audio/units/humans/spacewing_female_04.mp3` | 3.056 | -15.6 | Fast, loud, and not landing yet. |
| humans_spacewing_female_05 | humans | spacewing |  | female | `Legends/audio/units/humans/spacewing_female_05.mp3` | 2.142 | -16.2 | Catch me if you can, tin cans. |
| humans_spacewing_male_01 | humans | spacewing |  | male | `Legends/audio/units/humans/spacewing_male_01.mp3` | 2.247 | -15.9 | Clear skies? Not for long. |
| humans_spacewing_male_02 | humans | spacewing |  | male | `Legends/audio/units/humans/spacewing_male_02.mp3` | 2.56 | -15.6 | Wings hot. Manners cold. |
| humans_spacewing_male_03 | humans | spacewing |  | male | `Legends/audio/units/humans/spacewing_male_03.mp3` | 1.75 | -16.4 | I'll be gone before you blink. |
| humans_spacewing_male_04 | humans | spacewing |  | male | `Legends/audio/units/humans/spacewing_male_04.mp3` | 2.795 | -16.0 | Dogfight? More like dog-win. |
| humans_spacewing_male_05 | humans | spacewing |  | male | `Legends/audio/units/humans/spacewing_male_05.mp3` | 2.299 | -15.5 | Afterburners and afterthoughts. |
| humans_battleship_female_01 | humans | battleship |  | female | `Legends/audio/units/humans/battleship_female_01.mp3` | 3.239 | -15.7 | Bridge ready. The horizon looks nervous. |
| humans_battleship_female_02 | humans | battleship |  | female | `Legends/audio/units/humans/battleship_female_02.mp3` | 2.926 | -16.4 | We don't knock. We arrive from orbit. |
| humans_battleship_female_03 | humans | battleship |  | female | `Legends/audio/units/humans/battleship_female_03.mp3` | 2.403 | -15.6 | All stations, look impressive. |
| humans_battleship_female_04 | humans | battleship |  | female | `Legends/audio/units/humans/battleship_female_04.mp3` | 3.03 | -16.1 | Haven below, we're the umbrella with cannons. |
| humans_battleship_female_05 | humans | battleship |  | female | `Legends/audio/units/humans/battleship_female_05.mp3` | 3.004 | -15.8 | Captain on the bridge. Smile for the broadside. |
| humans_battleship_male_01 | humans | battleship |  | male | `Legends/audio/units/humans/battleship_male_01.mp3` | 3.265 | -16.2 | Broadside ready. Diplomacy cancelled. |
| humans_battleship_male_02 | humans | battleship |  | male | `Legends/audio/units/humans/battleship_male_02.mp3` | 3.971 | -16.6 | Big ship. Bigger guns. Small mercy. |
| humans_battleship_male_03 | humans | battleship |  | male | `Legends/audio/units/humans/battleship_male_03.mp3` | 2.717 | -16.0 | All hands, try not to scratch the paint. |
| humans_battleship_male_04 | humans | battleship |  | male | `Legends/audio/units/humans/battleship_male_04.mp3` | 2.011 | -16.2 | We brought the horizon with us. |
| humans_battleship_male_05 | humans | battleship |  | male | `Legends/audio/units/humans/battleship_male_05.mp3` | 3.056 | -16.1 | Requesting targets, not suggestions. |
| humans_elena_01 | humans | hero | STARTER-humans |  | `Legends/audio/units/humans/hero_elena_01.mp3` | 2.508 | -16.2 | Origin stands. So do I. |
| humans_elena_02 | humans | hero | STARTER-humans |  | `Legends/audio/units/humans/hero_elena_02.mp3` | 3.291 | -15.7 | Orders are orders. Results are better. |
| humans_elena_03 | humans | hero | STARTER-humans |  | `Legends/audio/units/humans/hero_elena_03.mp3` | 2.403 | -16.3 | Keep your heads. I'll keep the plan. |
| humans_elena_04 | humans | hero | STARTER-humans |  | `Legends/audio/units/humans/hero_elena_04.mp3` | 2.247 | -16.3 | We didn't come this far to flinch. |
| humans_elena_05 | humans | hero | STARTER-humans |  | `Legends/audio/units/humans/hero_elena_05.mp3` | 2.795 | -16.0 | Captain on deck. Try to look busy. |
| humans_mara_voss_01 | humans | hero | H-U1 |  | `Legends/audio/units/humans/hero_mara_voss_01.mp3` | 2.638 | -16.3 | Two guns. Zero patience. |
| humans_mara_voss_02 | humans | hero | H-U1 |  | `Legends/audio/units/humans/hero_mara_voss_02.mp3` | 2.22 | -16.3 | Line 'em up. I'll handle the rest. |
| humans_mara_voss_03 | humans | hero | H-U1 |  | `Legends/audio/units/humans/hero_mara_voss_03.mp3` | 3.161 | -16.3 | Sergeant says move. I say shoot. |
| humans_mara_voss_04 | humans | hero | H-U1 |  | `Legends/audio/units/humans/hero_mara_voss_04.mp3` | 2.247 | -16.3 | Reloading is for optimists. |
| humans_mara_voss_05 | humans | hero | H-U1 |  | `Legends/audio/units/humans/hero_mara_voss_05.mp3` | 2.377 | -15.8 | You brought a knife? Cute. |
| humans_imani_cole_01 | humans | hero | H-U2 |  | `Legends/audio/units/humans/hero_imani_cole_01.mp3` | 2.325 | -16.4 | Doctor's orders: don't die. |
| humans_imani_cole_02 | humans | hero | H-U2 |  | `Legends/audio/units/humans/hero_imani_cole_02.mp3` | 2.638 | -16.3 | I can fix the wound, not the attitude. |
| humans_imani_cole_03 | humans | hero | H-U2 |  | `Legends/audio/units/humans/hero_imani_cole_03.mp3` | 2.717 | -15.9 | Vitals steady. Your luck isn't. |
| humans_imani_cole_04 | humans | hero | H-U2 |  | `Legends/audio/units/humans/hero_imani_cole_04.mp3` | 2.612 | -16.3 | Hold still. Science is watching. |
| humans_imani_cole_05 | humans | hero | H-U2 |  | `Legends/audio/units/humans/hero_imani_cole_05.mp3` | 2.952 | -16.2 | Triage first. Heroics second. |
| humans_rhee_calder_01 | humans | hero | H-U3 |  | `Legends/audio/units/humans/hero_rhee_calder_01.mp3` | 2.691 | -16.0 | Pilot on foot. Still dangerous. |
| humans_rhee_calder_02 | humans | hero | H-U3 |  | `Legends/audio/units/humans/hero_rhee_calder_02.mp3` | 2.769 | -15.7 | Rockets packed. Excuses not. |
| humans_rhee_calder_03 | humans | hero | H-U3 |  | `Legends/audio/units/humans/hero_rhee_calder_03.mp3` | 2.873 | -15.8 | I fly things. Today I walk them. |
| humans_rhee_calder_04 | humans | hero | H-U3 |  | `Legends/audio/units/humans/hero_rhee_calder_04.mp3` | 2.534 | -16.1 | Helmet off. Game face on. |
| humans_rhee_calder_05 | humans | hero | H-U3 |  | `Legends/audio/units/humans/hero_rhee_calder_05.mp3` | 1.646 | -15.9 | Launch window is now. |
| humans_june_okada_01 | humans | hero | H-U4 |  | `Legends/audio/units/humans/hero_june_okada_01.mp3` | 2.952 | -15.8 | Fleet, form up. History's watching. |
| humans_june_okada_02 | humans | hero | H-U4 |  | `Legends/audio/units/humans/hero_june_okada_02.mp3` | 2.691 | -16.0 | Admiral's privilege: I go first. |
| humans_june_okada_03 | humans | hero | H-U4 |  | `Legends/audio/units/humans/hero_june_okada_03.mp3` | 3.004 | -15.9 | Steel nerves. Gold braid optional. |
| humans_june_okada_04 | humans | hero | H-U4 |  | `Legends/audio/units/humans/hero_june_okada_04.mp3` | 2.064 | -15.8 | A good plan beats a loud one. |
| humans_june_okada_05 | humans | hero | H-U4 |  | `Legends/audio/units/humans/hero_june_okada_05.mp3` | 3.213 | -15.7 | Command is calm. Cannons aren't. |
| creators_bot_01 | creators | worker |  |  | `Legends/audio/units/creators/bot_01.mp3` | 4.807 | -16.3 | Maintenance unit online. Affection: not installed. |
| creators_bot_02 | creators | worker |  |  | `Legends/audio/units/creators/bot_02.mp3` | 3.265 | -16.3 | Task queued. Complaints discarded. |
| creators_bot_03 | creators | worker |  |  | `Legends/audio/units/creators/bot_03.mp3` | 3.448 | -16.3 | Repairing. Do not interrupt the process. |
| creators_bot_04 | creators | worker |  |  | `Legends/audio/units/creators/bot_04.mp3` | 4.153 | -16.2 | Efficiency nominal. Humor module: absent. |
| creators_bot_05 | creators | worker |  |  | `Legends/audio/units/creators/bot_05.mp3` | 3.631 | -16.3 | Directive received. Executing without delay. |
| creators_mechbot_01 | creators | mechbot |  |  | `Legends/audio/units/creators/mechbot_01.mp3` | 3.736 | -16.4 | Target acquired. Empathy module: offline. |
| creators_mechbot_02 | creators | mechbot |  |  | `Legends/audio/units/creators/mechbot_02.mp3` | 3.448 | -16.0 | Scout pattern locked. Mercy not found. |
| creators_mechbot_03 | creators | mechbot |  |  | `Legends/audio/units/creators/mechbot_03.mp3` | 3.109 | -15.9 | Rifle charged. Ethics bypassed. |
| creators_mechbot_04 | creators | mechbot |  |  | `Legends/audio/units/creators/mechbot_04.mp3` | 3.213 | -15.7 | Hostile detected. Solution: delete. |
| creators_mechbot_05 | creators | mechbot |  |  | `Legends/audio/units/creators/mechbot_05.mp3` | 3.344 | -16.2 | Moving. Calculating. Eliminating. |
| creators_flamebot_01 | creators | flamebot |  |  | `Legends/audio/units/creators/flamebot_01.mp3` | 3.762 | -16.0 | Thermal protocol armed. Please remain still. |
| creators_flamebot_02 | creators | flamebot |  |  | `Legends/audio/units/creators/flamebot_02.mp3` | 3.997 | -15.6 | Combustion authorized. Evacuation denied. |
| creators_flamebot_03 | creators | flamebot |  |  | `Legends/audio/units/creators/flamebot_03.mp3` | 4.206 | -16.2 | Heat rising. Survival probability: falling. |
| creators_flamebot_04 | creators | flamebot |  |  | `Legends/audio/units/creators/flamebot_04.mp3` | 2.534 | -15.5 | Flame units do not negotiate. |
| creators_flamebot_05 | creators | flamebot |  |  | `Legends/audio/units/creators/flamebot_05.mp3` | 3.291 | -16.0 | Incineration scheduled. Have a nice day. |
| creators_kamikazi_01 | creators | kamikazi |  |  | `Legends/audio/units/creators/kamikazi_01.mp3` | 3.422 | -15.9 | Kamikaze protocol engaged. Have a nice day. |
| creators_kamikazi_02 | creators | kamikazi |  |  | `Legends/audio/units/creators/kamikazi_02.mp3` | 2.612 | -16.0 | Detonation countdown is a courtesy. |
| creators_kamikazi_03 | creators | kamikazi |  |  | `Legends/audio/units/creators/kamikazi_03.mp3` | 3.553 | -16.4 | One life. One target. Perfect math. |
| creators_kamikazi_04 | creators | kamikazi |  |  | `Legends/audio/units/creators/kamikazi_04.mp3` | 2.743 | -16.5 | Self-destruct is not a malfunction. |
| creators_kamikazi_05 | creators | kamikazi |  |  | `Legends/audio/units/creators/kamikazi_05.mp3` | 3.683 | -16.1 | Impact imminent. Gratitude unnecessary. |
| creators_flybot_01 | creators | flybot |  |  | `Legends/audio/units/creators/flybot_01.mp3` | 3.422 | -16.4 | Aerial sensor active. Privacy revoked. |
| creators_flybot_02 | creators | flybot |  |  | `Legends/audio/units/creators/flybot_02.mp3` | 3.866 | -16.2 | Scanning from above. Hiding is inefficient. |
| creators_flybot_03 | creators | flybot |  |  | `Legends/audio/units/creators/flybot_03.mp3` | 3.03 | -16.3 | Flight stable. Observation continuous. |
| creators_flybot_04 | creators | flybot |  |  | `Legends/audio/units/creators/flybot_04.mp3` | 3.318 | -15.7 | Visual lock confirmed. You are catalogued. |
| creators_flybot_05 | creators | flybot |  |  | `Legends/audio/units/creators/flybot_05.mp3` | 2.743 | -16.0 | Altitude held. Threats mapped. |
| creators_wingbot_01 | creators | wingbot |  |  | `Legends/audio/units/creators/wingbot_01.mp3` | 3.239 | -16.4 | Interceptor armed. Escape vectors closed. |
| creators_wingbot_02 | creators | wingbot |  |  | `Legends/audio/units/creators/wingbot_02.mp3` | 2.821 | -15.5 | Air superiority is not a suggestion. |
| creators_wingbot_03 | creators | wingbot |  |  | `Legends/audio/units/creators/wingbot_03.mp3` | 3.657 | -15.6 | Lock acquired. Evasion probability: low. |
| creators_wingbot_04 | creators | wingbot |  |  | `Legends/audio/units/creators/wingbot_04.mp3` | 2.638 | -15.5 | Strafing run calculated. Beginning. |
| creators_wingbot_05 | creators | wingbot |  |  | `Legends/audio/units/creators/wingbot_05.mp3` | 2.168 | -16.2 | The sky belongs to the network. |
| creators_transformer_01 | creators | transformer |  |  | `Legends/audio/units/creators/transformer_01.mp3` | 4.284 | -16.2 | War configuration engaged. Mercy disengaged. |
| creators_transformer_02 | creators | transformer |  |  | `Legends/audio/units/creators/transformer_02.mp3` | 3.422 | -16.1 | Cannon charged. Negotiation archived. |
| creators_transformer_03 | creators | transformer |  |  | `Legends/audio/units/creators/transformer_03.mp3` | 4.023 | -16.4 | Heavy unit online. Resistance logged as error. |
| creators_transformer_04 | creators | transformer |  |  | `Legends/audio/units/creators/transformer_04.mp3` | 3.971 | -15.9 | Transform complete. Threat assessment: absolute. |
| creators_transformer_05 | creators | transformer |  |  | `Legends/audio/units/creators/transformer_05.mp3` | 2.9 | -16.3 | Siege mode. Survivors optional. |
| creators_general_01_01 | creators | hero | STARTER-creators |  | `Legends/audio/units/creators/hero_general_01_01.mp3` | 3.84 | -16.2 | General-01 online. All units will comply. |
| creators_general_01_02 | creators | hero | STARTER-creators |  | `Legends/audio/units/creators/hero_general_01_02.mp3` | 3.579 | -16.5 | Strategy complete. Opposition irrelevant. |
| creators_general_01_03 | creators | hero | STARTER-creators |  | `Legends/audio/units/creators/hero_general_01_03.mp3` | 3.082 | -16.1 | I do not improvise. I calculate. |
| creators_general_01_04 | creators | hero | STARTER-creators |  | `Legends/audio/units/creators/hero_general_01_04.mp3` | 3.971 | -15.6 | Command accepted. Victory is the only output. |
| creators_general_01_05 | creators | hero | STARTER-creators |  | `Legends/audio/units/creators/hero_general_01_05.mp3` | 2.638 | -16.4 | Kulworth's design does not fail. |
| creators_general_02_01 | creators | hero | C-U1 |  | `Legends/audio/units/creators/hero_general_02_01.mp3` | 3.866 | -16.3 | Repair lattice online. Losses are temporary. |
| creators_general_02_02 | creators | hero | C-U1 |  | `Legends/audio/units/creators/hero_general_02_02.mp3` | 3.657 | -16.2 | Damaged units restored. Continue the directive. |
| creators_general_02_03 | creators | hero | C-U1 |  | `Legends/audio/units/creators/hero_general_02_03.mp3` | 3.892 | -16.5 | Mending is strategy. Waste is forbidden. |
| creators_general_02_04 | creators | hero | C-U1 |  | `Legends/audio/units/creators/hero_general_02_04.mp3` | 2.926 | -16.0 | Welding complete. Return to function. |
| creators_general_02_05 | creators | hero | C-U1 |  | `Legends/audio/units/creators/hero_general_02_05.mp3` | 3.056 | -15.9 | I rebuild what lesser systems abandon. |
| creators_general_03_01 | creators | hero | C-U2 |  | `Legends/audio/units/creators/hero_general_03_01.mp3` | 3.892 | -16.5 | Signal intrusion ready. Their thoughts are ours. |
| creators_general_03_02 | creators | hero | C-U2 |  | `Legends/audio/units/creators/hero_general_03_02.mp3` | 3.082 | -16.1 | Frequencies hijacked. Control transferred. |
| creators_general_03_03 | creators | hero | C-U2 |  | `Legends/audio/units/creators/hero_general_03_03.mp3` | 3.84 | -16.2 | Jamming field stable. Enemy coordination: null. |
| creators_general_03_04 | creators | hero | C-U2 |  | `Legends/audio/units/creators/hero_general_03_04.mp3` | 2.377 | -16.0 | I speak on every channel they trust. |
| creators_general_03_05 | creators | hero | C-U2 |  | `Legends/audio/units/creators/hero_general_03_05.mp3` | 1.698 | -16.4 | Their machines will answer me. |
| creators_general_04_01 | creators | hero | C-U3 |  | `Legends/audio/units/creators/hero_general_04_01.mp3` | 2.952 | -16.0 | Ghost protocol. I was never here. |
| creators_general_04_02 | creators | hero | C-U3 |  | `Legends/audio/units/creators/hero_general_04_02.mp3` | 3.579 | -16.2 | Stealth engaged. Detection is a myth. |
| creators_general_04_03 | creators | hero | C-U3 |  | `Legends/audio/units/creators/hero_general_04_03.mp3` | 3.344 | -16.0 | Blade ready. Witnesses unnecessary. |
| creators_general_04_04 | creators | hero | C-U3 |  | `Legends/audio/units/creators/hero_general_04_04.mp3` | 2.952 | -16.2 | Phase shift complete. Target unaware. |
| creators_general_04_05 | creators | hero | C-U3 |  | `Legends/audio/units/creators/hero_general_04_05.mp3` | 1.855 | -15.8 | Silence is the weapon. |
| creators_goremaw_01 | creators | hero | C-U4 |  | `Legends/audio/units/creators/hero_goremaw_01.mp3` | 4.362 | -16.0 | Neural leash stable. Beast output: obedient. |
| creators_goremaw_02 | creators | hero | C-U4 |  | `Legends/audio/units/creators/hero_goremaw_02.mp3` | 3.918 | -16.5 | Iron Alpha online. Hunger redirected. |
| creators_goremaw_03 | creators | hero | C-U4 |  | `Legends/audio/units/creators/hero_goremaw_03.mp3` | 3.579 | -16.4 | Control device nominal. Prey designated. |
| creators_goremaw_04 | creators | hero | C-U4 |  | `Legends/audio/units/creators/hero_goremaw_04.mp3` | 2.299 | -16.3 | The maw obeys the network. |
| creators_goremaw_05 | creators | hero | C-U4 |  | `Legends/audio/units/creators/hero_goremaw_05.mp3` | 4.127 | -16.1 | Leashed fury authorized. Release on command. |
| kami_acolyte_01 | kami | worker |  |  | `Legends/audio/units/kami/acolyte_01.mp3` | 4.415 | -16.3 | Even storms, my friend, must pause to breathe. |
| kami_acolyte_02 | kami | worker |  |  | `Legends/audio/units/kami/acolyte_02.mp3` | 4.153 | -16.2 | Fear makes giants of shadows, dear friend. |
| kami_acolyte_03 | kami | worker |  |  | `Legends/audio/units/kami/acolyte_03.mp3` | 3.291 | -16.3 | Do not hurry the river, young one. |
| kami_acolyte_04 | kami | worker |  |  | `Legends/audio/units/kami/acolyte_04.mp3` | 4.258 | -16.3 | The quietest mind hears the furthest thunder. |
| kami_acolyte_05 | kami | worker |  |  | `Legends/audio/units/kami/acolyte_05.mp3` | 4.415 | -16.3 | Patience, dear friend... wise hands wait. |
| kami_guardian_01 | kami | guardian |  |  | `Legends/audio/units/kami/guardian_01.mp3` | 4.885 | -16.2 | Stand beside me, friend. Walls remember promises. |
| kami_guardian_02 | kami | guardian |  |  | `Legends/audio/units/kami/guardian_02.mp3` | 4.206 | -16.3 | A gate is strong because someone stayed. |
| kami_guardian_03 | kami | guardian |  |  | `Legends/audio/units/kami/guardian_03.mp3` | 4.389 | -16.3 | Rest a moment, young one. Courage tires too. |
| kami_guardian_04 | kami | guardian |  |  | `Legends/audio/units/kami/guardian_04.mp3` | 4.519 | -16.4 | Let the storm knock. We decide who enters. |
| kami_guardian_05 | kami | guardian |  |  | `Legends/audio/units/kami/guardian_05.mp3` | 4.075 | -16.3 | I held this line long. Glad you came. |
| kami_mindweaver_01 | kami | mindweaver |  |  | `Legends/audio/units/kami/mindweaver_01.mp3` | 3.605 | -16.3 | Every mind is a knot, dear friend. |
| kami_mindweaver_02 | kami | mindweaver |  |  | `Legends/audio/units/kami/mindweaver_02.mp3` | 4.049 | -16.3 | Whose thought was that... yours, young one? |
| kami_mindweaver_03 | kami | mindweaver |  |  | `Legends/audio/units/kami/mindweaver_03.mp3` | 3.683 | -16.3 | Some knots loosen when we stop tugging. |
| kami_mindweaver_04 | kami | mindweaver |  |  | `Legends/audio/units/kami/mindweaver_04.mp3` | 4.18 | -16.3 | Even fear, friend, wants to be understood. |
| kami_mindweaver_05 | kami | mindweaver |  |  | `Legends/audio/units/kami/mindweaver_05.mp3` | 3.892 | -16.5 | Come closer in thought. I only listen. |
| kami_specter_01 | kami | specter |  |  | `Legends/audio/units/kami/specter_01.mp3` | 3.788 | -15.7 | Did you hear that, friend? Neither did I. |
| kami_specter_02 | kami | specter |  |  | `Legends/audio/units/kami/specter_02.mp3` | 3.709 | -16.3 | The dark is simply polite, young one. |
| kami_specter_03 | kami | specter |  |  | `Legends/audio/units/kami/specter_03.mp3` | 4.101 | -16.2 | Shadows follow only those who carry light. |
| kami_specter_04 | kami | specter |  |  | `Legends/audio/units/kami/specter_04.mp3` | 3.788 | -16.3 | Look away, friend. I prefer the corner. |
| kami_specter_05 | kami | specter |  |  | `Legends/audio/units/kami/specter_05.mp3` | 4.075 | -16.2 | Fear not the unseen. It may guard you. |
| kami_oracle_01 | kami | oracle |  |  | `Legends/audio/units/kami/oracle_01.mp3` | 3.527 | -16.3 | Tomorrow waits for you to choose, friend. |
| kami_oracle_02 | kami | oracle |  |  | `Legends/audio/units/kami/oracle_02.mp3` | 3.709 | -16.2 | The future arrives dressed as today. |
| kami_oracle_03 | kami | oracle |  |  | `Legends/audio/units/kami/oracle_03.mp3` | 3.318 | -16.3 | Look kindly at now, young one. |
| kami_oracle_04 | kami | oracle |  |  | `Legends/audio/units/kami/oracle_04.mp3` | 3.944 | -15.6 | Nothing, dear friend, is written in ink. |
| kami_oracle_05 | kami | oracle |  |  | `Legends/audio/units/kami/oracle_05.mp3` | 4.153 | -16.3 | The long road bends toward those who walk. |
| kami_wraith_01 | kami | wraith |  |  | `Legends/audio/units/kami/wraith_01.mp3` | 4.336 | -16.0 | Look up, friend. Even heavy hearts glide. |
| kami_wraith_02 | kami | wraith |  |  | `Legends/audio/units/kami/wraith_02.mp3` | 3.788 | -16.0 | From above, even battles look small. |
| kami_wraith_03 | kami | wraith |  |  | `Legends/audio/units/kami/wraith_03.mp3` | 3.422 | -16.3 | Does the bird carry the sky, young one? |
| kami_wraith_04 | kami | wraith |  |  | `Legends/audio/units/kami/wraith_04.mp3` | 4.415 | -16.3 | Spread your wings. The wind waits patiently. |
| kami_wraith_05 | kami | wraith |  |  | `Legends/audio/units/kami/wraith_05.mp3` | 4.441 | -16.2 | Everything returns, gently, to the ground. |
| kami_psion_01 | kami | psion |  |  | `Legends/audio/units/kami/psion_01.mp3` | 3.814 | -16.3 | The crystal shows the light, and you. |
| kami_psion_02 | kami | psion |  |  | `Legends/audio/units/kami/psion_02.mp3` | 3.918 | -16.3 | Mirrors never lie, nor tell all. |
| kami_psion_03 | kami | psion |  |  | `Legends/audio/units/kami/psion_03.mp3` | 3.944 | -16.3 | A quiet mind sets starlight working. |
| kami_psion_04 | kami | psion |  |  | `Legends/audio/units/kami/psion_04.mp3` | 4.153 | -16.3 | The clearest glass, friend, forgets itself. |
| kami_psion_05 | kami | psion |  |  | `Legends/audio/units/kami/psion_05.mp3` | 4.127 | -16.3 | Stay still. Even bright eyes need time. |
| kami_zarael_01 | kami | hero | STARTER-kami |  | `Legends/audio/units/kami/hero_zarael_01.mp3` | 3.997 | -16.3 | Ah, you hear me, young one. Good. |
| kami_zarael_02 | kami | hero | STARTER-kami |  | `Legends/audio/units/kami/hero_zarael_02.mp3` | 4.31 | -16.3 | Fear knocks politely, even at old prisons. |
| kami_zarael_03 | kami | hero | STARTER-kami |  | `Legends/audio/units/kami/hero_zarael_03.mp3` | 4.18 | -16.2 | Old prisons open, friend, through forgetting. |
| kami_zarael_04 | kami | hero | STARTER-kami |  | `Legends/audio/units/kami/hero_zarael_04.mp3` | 4.31 | -16.3 | Many stars went out. I trust dawn. |
| kami_zarael_05 | kami | hero | STARTER-kami |  | `Legends/audio/units/kami/hero_zarael_05.mp3` | 4.153 | -16.2 | Walk with me. Shared wisdom weighs less. |
| kami_vaelith_01 | kami | hero | K-U1 |  | `Legends/audio/units/kami/hero_vaelith_01.mp3` | 3.396 | -16.2 | Looking for me, friend? I was here. |
| kami_vaelith_02 | kami | hero | K-U1 |  | `Legends/audio/units/kami/hero_vaelith_02.mp3` | 3.553 | -16.3 | Some are safest when no one looks. |
| kami_vaelith_03 | kami | hero | K-U1 |  | `Legends/audio/units/kami/hero_vaelith_03.mp3` | 4.075 | -16.3 | Quiet footsteps leave the longest echoes. |
| kami_vaelith_04 | kami | hero | K-U1 |  | `Legends/audio/units/kami/hero_vaelith_04.mp3` | 4.545 | -16.3 | Slip softly, friend. The world notices little. |
| kami_vaelith_05 | kami | hero | K-U1 |  | `Legends/audio/units/kami/hero_vaelith_05.mp3` | 3.944 | -16.3 | I am near, especially when unseen. |
| kami_senu_01 | kami | hero | K-U2 |  | `Legends/audio/units/kami/hero_senu_01.mp3` | 4.18 | -16.3 | Sit by me, child. The chorus welcomes you. |
| kami_senu_02 | kami | hero | K-U2 |  | `Legends/audio/units/kami/hero_senu_02.mp3` | 4.362 | -16.4 | I remember, child, when stars were shy. |
| kami_senu_03 | kami | hero | K-U2 |  | `Legends/audio/units/kami/hero_senu_03.mp3` | 3.709 | -16.2 | Many voices, and not one alone. |
| kami_senu_04 | kami | hero | K-U2 |  | `Legends/audio/units/kami/hero_senu_04.mp3` | 4.989 | -16.3 | Rest, dear friend. Even watching began softly. |
| kami_senu_05 | kami | hero | K-U2 |  | `Legends/audio/units/kami/hero_senu_05.mp3` | 4.206 | -16.3 | A soft song holds back armies, child. |
| kami_kaithos_01 | kami | hero | K-U3 |  | `Legends/audio/units/kami/hero_kaithos_01.mp3` | 4.624 | -16.2 | Steady, young one. The heart guides the spear. |
| kami_kaithos_02 | kami | hero | K-U3 |  | `Legends/audio/units/kami/hero_kaithos_02.mp3` | 3.683 | -15.9 | Aim past the foe, at your fear. |
| kami_kaithos_03 | kami | hero | K-U3 |  | `Legends/audio/units/kami/hero_kaithos_03.mp3` | 4.598 | -16.3 | One calm strike outweighs a hundred angry. |
| kami_kaithos_04 | kami | hero | K-U3 |  | `Legends/audio/units/kami/hero_kaithos_04.mp3` | 4.127 | -15.6 | This lance taught me, friend, to wait. |
| kami_kaithos_05 | kami | hero | K-U3 |  | `Legends/audio/units/kami/hero_kaithos_05.mp3` | 4.728 | -16.3 | Stand tall, not proud. Pride is heavy. |
| kami_elyndra_01 | kami | hero | K-U4 |  | `Legends/audio/units/kami/hero_elyndra_01.mp3` | 4.833 | -16.2 | Walk the unlit path, friend. Darkness teaches. |
| kami_elyndra_02 | kami | hero | K-U4 |  | `Legends/audio/units/kami/hero_elyndra_02.mp3` | 3.213 | -16.3 | Must you throw back what is thrown? |
| kami_elyndra_03 | kami | hero | K-U4 |  | `Legends/audio/units/kami/hero_elyndra_03.mp3` | 4.702 | -15.5 | Two worlds, dear friend, neither as it seemed. |
| kami_elyndra_04 | kami | hero | K-U4 |  | `Legends/audio/units/kami/hero_elyndra_04.mp3` | 3.866 | -16.3 | Borrow carefully from an enemy, young one. |
| kami_elyndra_05 | kami | hero | K-U4 |  | `Legends/audio/units/kami/hero_elyndra_05.mp3` | 4.989 | -16.3 | Come, traveler. Dark roads know kind footsteps. |
| brugholi_drone_01 | brugholi | worker |  |  | `Legends/audio/units/brugholi/drone_01.mp3` | 1.541 | -16.5 | Curious wet snuffle and small claw scrapes, plump scavenger creature, short greedy chitter |
| brugholi_drone_02 | brugholi | worker |  |  | `Legends/audio/units/brugholi/drone_02.mp3` | 1.489 | -16.5 | Gurgling grunt with quick clicking mouthparts, small alien scavenger acknowledging |
| brugholi_drone_03 | brugholi | worker |  |  | `Legends/audio/units/brugholi/drone_03.mp3` | 1.75 | -16.1 | Short eager slurp and three soft clicks, little creature |
| brugholi_drone_04 | brugholi | worker |  |  | `Legends/audio/units/brugholi/drone_04.mp3` | 1.881 | -16.3 | Nervous throaty hiss with tiny claw taps, alien scavenger |
| brugholi_drone_05 | brugholi | worker |  |  | `Legends/audio/units/brugholi/drone_05.mp3` | 1.907 | -15.9 | Bubbling low gurgle ending in a single click, small beast |
| brugholi_grunt_01 | brugholi | grunt |  |  | `Legends/audio/units/brugholi/grunt_01.mp3` | 1.254 | -16.0 | Lean alien warrior grunt, aggressive raspy snarl with insectoid mandible clicks, no words |
| brugholi_grunt_02 | brugholi | grunt |  |  | `Legends/audio/units/brugholi/grunt_02.mp3` | 1.332 | -16.2 | Short demonic huff followed by two sharp mandible clicks, creature acknowledging |
| brugholi_grunt_03 | brugholi | grunt |  |  | `Legends/audio/units/brugholi/grunt_03.mp3` | 1.672 | -16.5 | Raspy throat growl answering a command, snarling alien beast with clicking mandibles, no speech |
| brugholi_grunt_04 | brugholi | grunt |  |  | `Legends/audio/units/brugholi/grunt_04.mp3` | 1.75 | -16.3 | Wet blade scrape plus a throaty guttural grunt, alien warrior |
| brugholi_grunt_05 | brugholi | grunt |  |  | `Legends/audio/units/brugholi/grunt_05.mp3` | 1.437 | -15.7 | Sharp guttural alien bark with chitinous clicking undertone, no screech |
| brugholi_skitter_01 | brugholi | skitter |  |  | `Legends/audio/units/brugholi/skitter_01.mp3` | 1.985 | -16.5 | Tiny frantic six-legged crawler chittering rapidly, small insect creature |
| brugholi_skitter_02 | brugholi | skitter |  |  | `Legends/audio/units/brugholi/skitter_02.mp3` | 1.646 | -16.9 | Rapid little claw skittering on stone with insect clicks |
| brugholi_skitter_03 | brugholi | skitter |  |  | `Legends/audio/units/brugholi/skitter_03.mp3` | 1.802 | -16.5 | Nervous quick burst of small chittering clicks |
| brugholi_skitter_04 | brugholi | skitter |  |  | `Legends/audio/units/brugholi/skitter_04.mp3` | 2.038 | -16.3 | Scurrying tiny legs and a small hiss |
| brugholi_skitter_05 | brugholi | skitter |  |  | `Legends/audio/units/brugholi/skitter_05.mp3` | 1.881 | -16.1 | Frantic tiny clicking, small spiny crawler, agitated |
| brugholi_gorefang_01 | brugholi | gorefang |  |  | `Legends/audio/units/brugholi/gorefang_01.mp3` | 1.62 | -15.7 | Wet snapping jaws and a low beast growl, large fanged alien hound |
| brugholi_gorefang_02 | brugholi | gorefang |  |  | `Legends/audio/units/brugholi/gorefang_02.mp3` | 1.802 | -16.3 | Heavy jaw snap with slobbering low snarl |
| brugholi_gorefang_03 | brugholi | gorefang |  |  | `Legends/audio/units/brugholi/gorefang_03.mp3` | 1.254 | -16.0 | Guttural hound-like demon rumble, deep chest |
| brugholi_gorefang_04 | brugholi | gorefang |  |  | `Legends/audio/units/brugholi/gorefang_04.mp3` | 1.75 | -16.1 | Bone-crunching bite snap, big fanged beast |
| brugholi_gorefang_05 | brugholi | gorefang |  |  | `Legends/audio/units/brugholi/gorefang_05.mp3` | 2.011 | -16.3 | Low prowling growl with fangs clicking together |
| brugholi_trenchmaw_01 | brugholi | trenchmaw |  |  | `Legends/audio/units/brugholi/trenchmaw_01.mp3` | 1.672 | -16.3 | Deep subterranean burrowing rumble, huge creature underground |
| brugholi_trenchmaw_02 | brugholi | trenchmaw |  |  | `Legends/audio/units/brugholi/trenchmaw_02.mp3` | 1.829 | -16.3 | Wet grinding gulp from a giant circular mouth, burrower beast |
| brugholi_trenchmaw_03 | brugholi | trenchmaw |  |  | `Legends/audio/units/brugholi/trenchmaw_03.mp3` | 2.038 | -16.3 | Muffled deep roar from below the earth, massive burrower |
| brugholi_trenchmaw_04 | brugholi | trenchmaw |  |  | `Legends/audio/units/brugholi/trenchmaw_04.mp3` | 1.776 | -15.9 | Grinding teeth with dirt and stones crumbling, burrowing monster |
| brugholi_trenchmaw_05 | brugholi | trenchmaw |  |  | `Legends/audio/units/brugholi/trenchmaw_05.mp3` | 1.985 | -16.3 | Cavernous hungry low bellow, huge round burrower |
| brugholi_carrion_01 | brugholi | carrion |  |  | `Legends/audio/units/brugholi/carrion_01.mp3` | 1.881 | -16.3 | Buzzing fleshy swarm rasp with leathery wing beats, bat-like flyer |
| brugholi_carrion_02 | brugholi | carrion |  |  | `Legends/audio/units/brugholi/carrion_02.mp3` | 1.672 | -16.4 | Leathery wing flaps and a wet rattling buzz |
| brugholi_carrion_03 | brugholi | carrion |  |  | `Legends/audio/units/brugholi/carrion_03.mp3` | 1.489 | -16.5 | Raspy insect drone with rattling wings, flying creature |
| brugholi_carrion_04 | brugholi | carrion |  |  | `Legends/audio/units/brugholi/carrion_04.mp3` | 1.933 | -15.6 | Circling buzzing rasp, swarming flyer |
| brugholi_carrion_05 | brugholi | carrion |  |  | `Legends/audio/units/brugholi/carrion_05.mp3` | 2.09 | -16.8 | Membranous wing flutter with a low hiss |
| brugholi_abomination_01 | brugholi | abomination |  |  | `Legends/audio/units/brugholi/abomination_01.mp3` | 1.593 | -15.9 | Huge hunched monster growl with bone spikes clattering |
| brugholi_abomination_02 | brugholi | abomination |  |  | `Legends/audio/units/brugholi/abomination_02.mp3` | 1.855 | -16.3 | Massive wet low demon roar, no scream |
| brugholi_abomination_03 | brugholi | abomination |  |  | `Legends/audio/units/brugholi/abomination_03.mp3` | 1.907 | -15.8 | Grinding bone plates and a deep guttural rumble |
| brugholi_abomination_04 | brugholi | abomination |  |  | `Legends/audio/units/brugholi/abomination_04.mp3` | 2.064 | -16.7 | Heavy monstrous breathing and stomping |
| brugholi_abomination_05 | brugholi | abomination |  |  | `Legends/audio/units/brugholi/abomination_05.mp3` | 2.09 | -16.4 | Deep distorted beast bellow, huge brute |
| brugholi_hatchling_01 | brugholi | hatchling |  |  | `Legends/audio/units/brugholi/hatchling_01.mp3` | 1.855 | -15.5 | Tiny larva squirming with soft wet gurgle, newborn creature |
| brugholi_hatchling_02 | brugholi | hatchling |  |  | `Legends/audio/units/brugholi/hatchling_02.mp3` | 0.679 | -15.7 | Small soft grub chirp with gentle clicks |
| brugholi_hatchling_03 | brugholi | hatchling |  |  | `Legends/audio/units/brugholi/hatchling_03.mp3` | 1.907 | -16.3 | Newborn insectoid tiny coo and squirming |
| brugholi_hatchling_04 | brugholi | hatchling |  |  | `Legends/audio/units/brugholi/hatchling_04.mp3` | 1.959 | -16.2 | Tiny hungry little chitter, baby creature |
| brugholi_hatchling_05 | brugholi | hatchling |  |  | `Legends/audio/units/brugholi/hatchling_05.mp3` | 1.907 | -16.4 | Soft wet baby-creature gurgle and wriggle |
| brugholi_brute_01 | brugholi | special |  |  | `Legends/audio/units/brugholi/brute_01.mp3` | 1.646 | -16.0 | Deep guttural subterranean demon bellow, heavy armored brute |
| brugholi_brute_02 | brugholi | special |  |  | `Legends/audio/units/brugholi/brute_02.mp3` | 2.064 | -16.3 | Heavy cleaver claw scrape and a low roar |
| brugholi_brute_03 | brugholi | special |  |  | `Legends/audio/units/brugholi/brute_03.mp3` | 1.698 | -16.2 | Armored brute snort with deep chest rumble |
| brugholi_brute_04 | brugholi | special |  |  | `Legends/audio/units/brugholi/brute_04.mp3` | 1.437 | -15.6 | Massive grunt with bone armor clacking |
| brugholi_brute_05 | brugholi | special |  |  | `Legends/audio/units/brugholi/brute_05.mp3` | 1.959 | -16.3 | Slow heavy low demon growl, huge brute |
| brugholi_kruul_01 | brugholi | hero | STARTER-brugholi |  | `Legends/audio/units/brugholi/hero_apex_kruul_01.mp3` | 1.829 | -20.3 | ffmpeg synth: 42 Hz sub-bass pressure pulse, slow 0.9 Hz heartbeat swell, 1.8 s, no voice/roar |
| brugholi_kruul_02 | brugholi | hero | STARTER-brugholi |  | `Legends/audio/units/brugholi/hero_apex_kruul_02.mp3` | 1.646 | -20.3 | ffmpeg synth: 50 Hz sub-bass pressure pulse, 1.1 Hz heartbeat swell, 1.6 s, no voice/roar |
| brugholi_kruul_03 | brugholi | hero | STARTER-brugholi |  | `Legends/audio/units/brugholi/hero_apex_kruul_03.mp3` | 2.038 | -20.3 | ffmpeg synth: 36 Hz + 55 Hz sub-bass dread swell, 0.8 Hz heartbeat, 2.0 s, no voice/roar |
| brugholi_kruul_04 | brugholi | hero | STARTER-brugholi |  | `Legends/audio/units/brugholi/hero_apex_kruul_04.mp3` | 1.75 | -20.3 | ffmpeg synth: 60 Hz sub-bass pressure pulse, 1.0 Hz heartbeat swell, 1.7 s, no voice/roar |
| brugholi_kruul_05 | brugholi | hero | STARTER-brugholi |  | `Legends/audio/units/brugholi/hero_apex_kruul_05.mp3` | 1.933 | -20.3 | ffmpeg synth: 45 Hz + 65 Hz sub-bass dread pulse, 1.2 Hz heartbeat, 1.9 s, no voice/roar |
| brugholi_skarn_01 | brugholi | hero | B-U1 |  | `Legends/audio/units/brugholi/hero_skarn_01.mp3` | 1.75 | -15.9 | Oversized jaw gnawing with wet crunching, hulking beast |
| brugholi_skarn_02 | brugholi | hero | B-U1 |  | `Legends/audio/units/brugholi/hero_skarn_02.mp3` | 2.09 | -16.2 | Hulking brute snarl with bone-trophy chains rattling |
| brugholi_skarn_03 | brugholi | hero | B-U1 |  | `Legends/audio/units/brugholi/hero_skarn_03.mp3` | 2.09 | -15.9 | Chewing growl with a scrape of a broken horn |
| brugholi_skarn_04 | brugholi | hero | B-U1 |  | `Legends/audio/units/brugholi/hero_skarn_04.mp3` | 1.881 | -16.2 | Heavy hungry guttural grunt, big jawed monster |
| brugholi_skarn_05 | brugholi | hero | B-U1 |  | `Legends/audio/units/brugholi/hero_skarn_05.mp3` | 1.985 | -16.5 | Jaw snap followed by a low demon huff |
| brugholi_vhessa_01 | brugholi | hero | B-U2 |  | `Legends/audio/units/brugholi/hero_vhessa_01.mp3` | 1.802 | -16.2 | Serpent hiss with rattling spines, matriarch creature |
| brugholi_vhessa_02 | brugholi | hero | B-U2 |  | `Legends/audio/units/brugholi/hero_vhessa_02.mp3` | 1.541 | -16.3 | Low gentle hiss with a slow pulsing rhythm, large serpent creature |
| brugholi_vhessa_03 | brugholi | hero | B-U2 |  | `Legends/audio/units/brugholi/hero_vhessa_03.mp3` | 1.855 | -16.3 | Chitinous crest clicks and a sibilant hiss, alien matriarch |
| brugholi_vhessa_04 | brugholi | hero | B-U2 |  | `Legends/audio/units/brugholi/hero_vhessa_04.mp3` | 1.149 | -16.3 | Organic ratchet of spines loading, creature |
| brugholi_vhessa_05 | brugholi | hero | B-U2 |  | `Legends/audio/units/brugholi/hero_vhessa_05.mp3` | 1.776 | -16.3 | Long coiling hiss, threatening serpent beast |
| brugholi_molgrath_01 | brugholi | hero | B-U3 |  | `Legends/audio/units/brugholi/hero_molgrath_01.mp3` | 1.489 | -16.2 | Deep guttural subterranean king bellow, huge burrower |
| brugholi_molgrath_02 | brugholi | hero | B-U3 |  | `Legends/audio/units/brugholi/hero_molgrath_02.mp3` | 2.09 | -16.3 | Six-legged burrower grinding through rock |
| brugholi_molgrath_03 | brugholi | hero | B-U3 |  | `Legends/audio/units/brugholi/hero_molgrath_03.mp3` | 1.75 | -16.1 | Heavy shovel claws scraping stone underground |
| brugholi_molgrath_04 | brugholi | hero | B-U3 |  | `Legends/audio/units/brugholi/hero_molgrath_04.mp3` | 1.985 | -16.4 | Cavernous king rumble, low and wide |
| brugholi_molgrath_05 | brugholi | hero | B-U3 |  | `Legends/audio/units/brugholi/hero_molgrath_05.mp3` | 2.038 | -15.7 | Low wide beast growl rising from below the earth |
| brugholi_ygra_01 | brugholi | hero | B-U4 |  | `Legends/audio/units/brugholi/hero_ygra_01.mp3` | 1.019 | -16.1 | Ancient towering queen-beast, slow deep dripping rumble from a huge maw |
| brugholi_ygra_02 | brugholi | hero | B-U4 |  | `Legends/audio/units/brugholi/hero_ygra_02.mp3` | 1.881 | -16.3 | Ancient huge creature, slow deep hungry growl |
| brugholi_ygra_03 | brugholi | hero | B-U4 |  | `Legends/audio/units/brugholi/hero_ygra_03.mp3` | 1.541 | -16.1 | Towering ancient beast breathing, wet and heavy |
| brugholi_ygra_04 | brugholi | hero | B-U4 |  | `Legends/audio/units/brugholi/hero_ygra_04.mp3` | 1.959 | -16.3 | Vast primordial low bellow, ancient monster |
| brugholi_ygra_05 | brugholi | hero | B-U4 |  | `Legends/audio/units/brugholi/hero_ygra_05.mp3` | 2.09 | -16.3 | Dripping jaws with a deep ancient rumble |
