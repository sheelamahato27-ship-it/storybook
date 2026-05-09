// storyService.js
// Provides robust data for exactly 10 high-quality stories for the Virtual Library.
// Stories have been extended to 3 pages per book for a realistic reading experience.

const LIBRARY_STORIES = [
    { 
        id: "lib-1", 
        genre: "Children's Story", 
        title: "The Glowing Mushroom", 
        pages: [
            "Deep in the magical forest, little Leo wandered away from the marked trail. The trees here were older, their roots thick and covered in emerald moss. As the sun began to set, casting long shadows, Leo noticed a soft golden light emanating from beneath a giant oak tree.",
            "He approached cautiously. It wasn't a firefly, but a massive mushroom that shone brighter than the stars. Its cap pulsed with a warm, comforting glow. Suddenly, from behind the oak's massive trunk, a tiny creature with emerald scales emerged. It had small wings and big, curious eyes.",
            "The tiny dragon sneezed, sending a spark of glitter into the air. 'Hello,' it chirped, its voice sounding like tiny wind chimes. Leo smiled, realizing that the forest wasn't scary at all, but full of wonderful secrets waiting to be found."
        ], 
        image: "/assets/book_child.png", 
        color: "#ff9f43" 
    },
    { 
        id: "lib-2", 
        genre: "Adventure", 
        title: "The Lost City", 
        pages: [
            "Three weeks into the unforgiving jungle, morale was dangerously low. The canopy grew so thick that noon looked like twilight, and the humidity clung to them like a heavy blanket. The compass had stopped working days ago, spinning wildly whenever they checked it.",
            "Just as they were about to turn back, the dense foliage finally broke. There it stood, bathed in a rare shaft of sunlight: colossal stone structures completely overgrown with ancient vines. Gold accents, untouched by time, gleamed from the crumbling archways.",
            "They slowly walked up the massive stone steps, the silence of the jungle replaced by the echo of their boots. The map, passed down for three generations, had been right. They had found the lost city of El Dorado."
        ], 
        image: "/assets/book_adv.png", 
        color: "#d35400" 
    },
    { 
        id: "lib-3", 
        genre: "Mystery", 
        title: "Midnight Train", 
        pages: [
            "The Midnight Express rattled over the old iron bridge, rain lashing against the windows. Detective Vance sat alone in Compartment 4, nursing a cold coffee. The train was supposed to be completely empty, yet heavy footsteps echoed down the narrow corridor outside his door.",
            "He slowly opened the door, but the hallway was deserted. Returning to his seat, he noticed something impossible: a piece of folded parchment resting on the red velvet cushion. It hadn't been there ten seconds ago. His heart pounded as he unfolded it.",
            "Written in hurried, elegant cursive were just five words: 'Don't look out the window.' Vance froze. Slowly, against his better judgment, he turned his head toward the glass. The reflection staring back at him was smiling, but he wasn't."
        ], 
        image: "/assets/book_mys.png", 
        color: "#8e44ad" 
    },
    { 
        id: "lib-4", 
        genre: "Horror", 
        title: "The Whispering House", 
        pages: [
            "The scratching started exactly at midnight. I lay frozen in bed as the sound echoed from beneath the wooden floorboards. It wasn't mice. The rhythm was too deliberate, too slow. Scratch... scratch... pause. It was moving closer to the foot of my bed.",
            "I forced myself to sit up and turn on the bedside lamp. The scratching stopped instantly. The silence that followed was somehow worse. I stood up and walked toward the antique mirror in the corner of the room to check my pale reflection.",
            "In the mirror, the room was perfectly reflected behind me. The bed, the lamp, the door. Everything was normal, except for the tall, unnatural shadow standing right over my shoulder. I didn't dare turn around."
        ], 
        image: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=800&auto=format&fit=crop", 
        color: "#c0392b" 
    },
    { 
        id: "lib-5", 
        genre: "Science Fiction", 
        title: "Protocol Zero", 
        pages: [
            "The alien megastructure hung silently in the void, a massive ring of dark metal set against the swirling neon purples of the surrounding nebula. Commander Vance's shuttle clamped onto the rusted docking bay with a heavy, metallic thud.",
            "He stepped through the airlock. The air inside tasted like static and old circuits. Cold blue lights flickered to life down the massive, cavernous hallway as if the station was waking up from a million-year slumber to greet its first visitor.",
            "A sudden hum vibrated through his boots. The central console, covered in indecipherable glyphs, illuminated. A holographic projection materialized in the center of the room, speaking in perfect, unaccented English: 'Protocol Zero initiated. Welcome back, Creator.'"
        ], 
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop", 
        color: "#2980b9" 
    },
    { 
        id: "lib-6", 
        genre: "Fantasy", 
        title: "Realm of Dragons", 
        pages: [
            "The earth trembled violently as the ancient beast shifted its weight inside the crystal cave. Its scales were the color of midnight, absorbing the faint light. Slowly, it opened one massive amber eye, fixing its gaze entirely on the tiny, trembling knight before it.",
            "Sir Kael gripped his sword, though he knew it was useless. Suddenly, a deafening screech tore through the sky outside. Kael looked back to see the royal guard descending from the clouds, riding on the backs of armored, majestic griffins.",
            "The dragon let out a low rumble that vibrated in Kael's chest. It wasn't a roar of anger, but a deep, rumbling laugh. The ancient magic in the cave began to glow, illuminating the walls with ancient runes. The true battle for the realm had just begun."
        ], 
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop", 
        color: "#16a085" 
    },
    { 
        id: "lib-7", 
        genre: "Romance", 
        title: "Autumn Leaves", 
        pages: [
            "The coffee shop was bustling, filled with the rich scent of roasted beans and warm cinnamon. Elara was rushing to a window seat when she collided with a stranger, sending a freshly poured latte splashing entirely down the front of his beige coat.",
            "She gasped, grabbing napkins in a panic. But when she looked up, expecting anger, she met a pair of warm hazel eyes. He started laughing. It was a messy, embarrassing start, but as they cleaned up the spill, they couldn't stop talking.",
            "Hours passed like minutes. They walked out of the cafe together, crunching through the orange and red autumn leaves covering the sidewalk. As the streetlights flickered on in the twilight, his hand gently brushed against hers. It was a perfect accident."
        ], 
        image: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=800&auto=format&fit=crop", 
        color: "#e84393" 
    },
    { 
        id: "lib-8", 
        genre: "Comedy", 
        title: "The Great Pancake Incident", 
        pages: [
            "It was supposed to be a simple Sunday breakfast. Dad had put on his 'Kiss the Cook' apron and confidently declared he was making his famous buttermilk pancakes. The disaster started when he completely forgot to put the lid on the electric mixer.",
            "With a loud mechanical whine, the mixer exploded into action, sending a violent snowstorm of white flour all over the kitchen. At the exact same time, Dad aggressively flipped a pancake with a spatula, launching it with way too much force.",
            "The perfectly round, golden pancake soared through the air and stuck permanently to one of the blades of the spinning ceiling fan. Buster the golden retriever sat calmly amidst the raining flour, looking extremely pleased with the chaotic morning."
        ], 
        image: "https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?q=80&w=800&auto=format&fit=crop", 
        color: "#f39c12" 
    },
    { 
        id: "lib-9", 
        genre: "Thriller", 
        title: "The Countdown", 
        pages: [
            "The abandoned warehouse was silent except for the harsh, metallic ticking. The timer blinked heavily in red LED: 00:59:00. Less than a minute. Agent Cross knelt beside the massive explosive device, his hands slick with cold sweat.",
            "He flipped open the bomb squad manual to page 42. It explicitly stated to cut the red wire first. But the schematics didn't match the chaotic mess of circuitry in front of him. His gut screamed that the manual was a deliberate trap. He needed to cut the blue wire.",
            "00:09:00. The ticking seemed to echo inside his skull. He raised the wire cutters. If he was wrong, this entire city block would be vaporized. He closed his eyes, held his breath, clamped down on the blue wire, and squeezed."
        ], 
        image: "https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=800&auto=format&fit=crop", 
        color: "#c0392b" 
    },
    { 
        id: "lib-10", 
        genre: "Slice of Life", 
        title: "Sunday Morning", 
        pages: [
            "Bright rays of morning sun finally peeked through the white linen curtains, casting long, warm geometric shadows across the hardwood floor. The apartment was completely silent, save for the distant, muffled sound of city traffic far below.",
            "The rich, dark smell of freshly brewed coffee drifted slowly from the kitchen, mingling with the scent of old paper from the massive bookshelf in the corner. It was a rare, unstructured day with no alarms, no emails, and absolutely no rush.",
            "Settling deep into the worn leather armchair with a hot ceramic mug in one hand and a thick, beloved novel in the other, a profound sense of peace washed over the room. In that exact moment, there was absolutely nowhere else in the world to be."
        ], 
        image: "https://images.unsplash.com/photo-1499914485622-a88fac536970?q=80&w=800&auto=format&fit=crop", 
        color: "#d35400" 
    }
];

export async function fetchAllStories() {
    return LIBRARY_STORIES;
}
