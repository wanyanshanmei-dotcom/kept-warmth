export const projects = [
  {
    id: 'albert-flower',
    title: 'Albert Flower',
    summary: 'A dorm lounge installation that invited neighbors to leave a note and receive a handwritten reply.',
    links: [],
    sections: [
      {
        heading: 'How it began',
        body: [
          'During finals in my first year, people in my residence hall left encouraging notes for students they barely knew. I’d been feeling alone, and it stayed with me that someone would take the time to write to a stranger. Putting Albert in the lounge was a way to pass that kindness on.',
        ],
      },
      {
        id: 'exchange',
        heading: 'How the exchange worked',
        body: [
          'A pot of daffodils named Albert sat beside a handwritten invitation, candy in a paper lantern, and two boxes. The invitation asked for a small, happy moment from the day. Writers put their notes in one box and came back to the other for replies I wrote by hand.',
          'Some people told Albert what was worrying them. They could leave their name off and still come back for a reply. One person left a room number. We never met in person, and the letters were enough.',
        ],
      },
    ],
    sources: [],
  },
  {
    id: 'light-the-warmth',
    title: 'The Warmth We Keep',
    summary: 'Choose a place in a photograph. Leave a memory to bring that part into focus.',
    links: [
      {label: 'Try The Warmth We Keep', href: 'https://wanyanshanmei-dotcom.github.io/light-the-warmth/studio.html'},
    ],
    guide: {
      intro: 'Move the slider to see the seaside photograph come into focus. In the studio, you choose where to begin and what to remember there.',
      steps: [
        'Select Add a photo. Choose how many memories will reveal the whole photograph, then select Choose photo. The starting number is 100.',
        'Click or tap anywhere on the portrait to preview that part of the photograph. Write a memory and select Save & light. You can attach another photograph, too.',
        'Select a lit part again to read the memory you left there. Use Edit on the memory card to change it.',
      ],
      figure: {
        file: 'warmth-voronoi-studio.webp',
        alt: 'The studio with the original seaside photograph, its softened portrait, and the Add a memory dialog.',
        caption: 'The portrait previews the selected region while you write a memory.',
      },
    },
    sections: [
      {
        heading: 'How it began',
        body: [
          'One difficult moment with someone close can crowd out all the small ways they’ve cared for you. A photo of my family dog had a way of bringing those memories back. I wanted those small moments to have somewhere to stay. Here, writing one down brings a little more of the photograph into focus.',
        ],
      },
      {
        id: 'precedent',
        heading: 'Related work',
        body: [
          'George Legrady’s Visegrád-Voronoi rearranges seven family photographs into a series of prints. PicMemory lets family members attach a story to a detail in a photograph. In my piece, a detail is both a place to leave a memory and the part of the image that comes back into focus when you save it.',
        ],
      },
      {
        id: 'method',
        body: [
          'The childhood photograph above uses the same rule as the studio. The number you choose determines how many pieces the photograph has, and each piece can hold one memory. The browser keeps your photographs and entries together on your device.',
        ],
      },
    ],
    methodSteps: [
      {title: 'Place one seed for each memory', body: 'The browser scales the photograph to at most 800 pixels along its longest side. It lays out one hidden point, or seed, for each region you choose. The seeds sit in rows with small, repeatable offsets. The photograph starts under an even haze.'},
      {title: 'Give every pixel to its nearest seed', body: [
        'Imagine two seeds in a photograph. The boundary falls where both are equally far away. Add more seeds and each gets its own set of nearest pixels. These sets form a Voronoi diagram. The code finds the nearest seed for every pixel by working across rows and then down columns.',
        'Select How it divides in the studio to see the seeds and boundaries. Pick a place in the photograph, guess which seed is closest, and then tap to see which region appears.',
      ]},
      {title: 'Bring the selected region into focus', body: 'The studio uses the pixel under your tap to find the region, then shows the photograph’s own colors and details there. A Gaussian blur on the reveal mask softens the transition into the surrounding haze. Save & light keeps the region lit and stores your text in IndexedDB. Select the same region later to find that entry.'},
    ],
    references: [
      {label: 'Visegrád-Voronoi', href: 'https://www.mat.ucsb.edu/~g.legrady/glWeb/Projects/vv/VisegradVoronoi.pdf#page=2', note: 'George Legrady’s prints from seven family photographs.'},
      {label: 'PicMemory', href: 'https://iagentntu.github.io/people/pdf/Lee_CHI16.pdf#page=2', note: 'Hung-Chi Lee and Jane Yung-jen Hsu’s CHI 2016 demonstration of family stories attached to photographs.'},
    ],
    sources: [
      {label: 'Studio and source code', href: 'https://github.com/wanyanshanmei-dotcom/light-the-warmth', note: 'JavaScript for the Voronoi regions, the soft reveal, and the local journal.'},
      {label: 'Earlier dot-portrait edition', href: 'https://wanyanshanmei-dotcom.github.io/the-warmth-we-keep-dot-portrait/', note: 'The archived stippled portrait and its original studio.'},
    ],
  },
  {
    id: 'a-walk-across-time',
    title: 'A Walk Across Time',
    summary: 'Hear your life alongside Su Shi’s at the same ages, as a duet for piano and flute.',
    links: [
      {label: 'Try A Walk Across Time', href: 'https://wanyanshanmei-dotcom.github.io/a-walk-across-time/'},
    ],
    guide: {
      intro: 'Start with one moment that changed something for you. The project places it beside Su Shi’s story at the same age and turns the two timelines into music. Su Shi’s chronology gives you all 35 events, including ones outside the duet’s age range.',
      steps: [
        'Open Write my story and enter your name.',
        'Enter your age at the time, rate how it feels in hindsight, and select Save entry. The title and notes are optional.',
        'Open Your entries to review, edit, or delete saved entries. Select Listen to hear your piano beside Su Shi’s flute.',
      ],
      figure: {
        file: 'walk-guide-timeline.webp?v=story-editor',
        alt: 'The story editor shows the name, age and feeling fields alongside saved entries.',
        caption: 'The story editor with fictional entries.',
      },
    },
    sections: [
      {
        heading: 'How it began',
        body: [
          'When I moved to Shanghai for an internship, I missed having someone to talk to. In Walden, Thoreau put words to a wish of mine to spend time away from the city. It felt like being understood by someone I could never meet.',
          [
            'Su Shi, a Song dynasty poet, rose to high office, was imprisoned over his writing, and was sent away to Huangzhou. There he farmed the Eastern Slope, went boating with friends, and wrote ',
            {label: 'the Red Cliff Odes', href: 'https://digitalarchive.npm.gov.tw/Collection/Detail/882?dep=P'},
            '. He later returned to court and was exiled again, eventually to Hainan. What stayed with me was how he kept writing, seeing friends, and making a life wherever he was sent.',
          ],
          'What was Su Shi doing when he was my age? The project puts two lives on that same age scale and turns the curves into music. Hearing them together felt like having him along for a stretch of the way.',
        ],
      },
    ],
    methodSteps: [
      {title: 'Put two lives on the same age scale', body: 'Each event has an age and a height. The height shows how that event felt, or how the artist reads it in Su Shi’s case. Of 35 historical stories in the project, 19 shape his curve. Visitors choose their own events and heights. A smooth line connects each set of points while preserving its peaks and dips.'},
      {title: 'Read the shape as a musical phrase', body: 'The default duet has eight four-beat bars. In each age interval, the height of a curve sets the approximate pitch range, and its shape tells the melody to rise, fall, reach a peak, dip, or stay level. The notes come from C, D, E, G, and A and favor tones in the current chord. The usual rhythm is short, short, long.'},
      {title: 'Add expression to a phrase', body: 'The score can give an event a rest, echo, or accent. A rest adds a pause, an echo repeats the opening, and an accent strengthens the first note. The recordings above compare a rest and an accent on the same event.'},
      {title: 'Play the two voices together', body: 'Piano plays the visitor’s timeline and flute plays Su Shi’s. Both follow the same ages and harmony. One leads while the other answers, and either timeline can also play on its own. When the listener continues into Su Shi’s later years, the piano leaves space once the personal timeline ends.'},
    ],
    sources: [
      {label: 'A short chronology of Su Shi', href: 'https://fns.pdsu.edu.cn/info/1062/1655.htm', note: 'Historical chronology published by Pingdingshan University, in Chinese.'},
      {label: 'History of Song, volume 338', href: 'https://zh.wikisource.org/wiki/宋史/卷338', note: 'Su Shi’s biography in the original Chinese.'},
      {label: 'Salamander Grand Piano', href: 'https://github.com/Tonejs/audio/blob/master/salamander/README', note: 'Alexander Holm’s piano recordings, CC BY 3.0, distributed through Tone.js and adapted for playback.'},
    ],
  },
  {
    id: 'inner-landscapes',
    title: 'Inner Landscapes',
    summary: 'A neural painting system that uses music and images to make films about emotion.',
    links: [
      {label: 'Try Inner Landscape', href: 'https://wanyanshanmei-dotcom.github.io/inner-landscapes-studio/'},
      {label: 'Math+Code+Art tutorial', href: 'https://math-code-art.github.io/tutorials/random-walk-neural/'},
      {label: 'GitHub', href: 'https://github.com/wanyanshanmei-dotcom/inner-landscapes-studio'},
    ],
    sections: [
      {
        heading: 'How it began',
        body: [
          'Inner Landscapes began as a way to learn how a neural network works by making it paint. The experiment starts with a painting and a song. If a brush returns to the same spot after the music changes, what color should it leave? The network’s answer becomes a mark on the canvas.',
          'The brush could leave a few soft marks during a quiet passage, then bunch up and turn sharply when the music grew tense. The five films explore how those changes in movement and color can express a feeling.',
        ],
      },
      {
        id: 'precedent',
        heading: 'Related work',
        body: [
          [
            {label: 'NeuroMV', href: 'https://kayoyin.github.io/blog/post/neuromv/'},
            ' by Kevin Chen, Maya Shen, Kayo Yin, and Kenneth Zheng queries a neural network at individual image positions to generate each frame. Inner Landscapes adapts that idea to color strokes on an accumulating canvas. Earlier marks remain visible, carrying traces of past moments in the music.',
          ],
        ],
      },
    ],
    workflow: ['Image and music', 'Predict colors', 'Build brushstrokes', 'Finish the film'],
    methodSteps: [
      {
        title: 'Learn a color rule from the image and music',
        figure: {
          file: 'inner-method-color-clean.webp',
          alt: 'An image position and the current music enter a neural network. Its predicted RGB color is compared with the target color from the image.',
        },
        body: [
          'A Mel spectrogram turns each moment of the soundtrack into a set of numbers describing how much energy is in different frequency bands. The network uses a position in the image and the sound features for that moment as inputs. It predicts one color, expressed as red, green, and blue values. During training it compares that prediction with the color at the corresponding spot in the reference and adjusts when the colors differ.',
          'The sound gives the network a way to respond as the music changes. The position is encoded at several scales so the network can learn broad shapes and smaller details. Training puts extra weight on edges to keep recognizable forms as the brushwork becomes more abstract.',
        ],
      },
      {
        title: 'Let the image breathe with the music',
        body: 'The same painting is prepared at three scales, from wide to middle to close. A smoothed measure of energy in the music determines which scale guides a stretch of drawing, with a short hold so the view has time to settle. As the music changes, new marks can bring out a close detail or pull attention back to the whole scene. This creates the feeling of zooming in and out as the music breathes.',
        figure: {
          file: 'inner-method-scales-clean.webp',
          alt: 'Wide, middle, and closer crops of the same coastal painting.',
        },
      },
      {
        title: 'Draw with wandering brushes',
        body: 'Each virtual brush follows a random walk. It takes a step, turns by a random amount, and takes another step. It uses the color learned by the network to paint each short line. The sound also controls how far the brush travels, how much it turns, and how wide or translucent the mark is. New marks build on one canvas, so a bright passage can still be visible as the music settles.',
        figure: {
          file: 'inner-method-walk-clean.webp',
          alt: 'The brush turns, moves forward, asks the network for a color, and paints a stroke.',
        },
      },
      {
        title: 'Tune the movement and palette for each emotion',
        body: [
          'Each film has its own settings for stroke length, turning, width, and opacity. Calm uses gentler turns and a cooler tint. Anxiety uses sharper turns and narrower, warmer marks. These choices let music with a different character produce a different kind of movement, from a quiet drift to a restless trail.',
          'Color filters shape the palette at more than one stage. The reference images receive saturation and contrast adjustments before training. For Loneliness, the completed frames are color-matched toward the original painting to retain its muted sea palette. The accumulating frames are then combined with the selected soundtrack to make the film.',
        ],
      },
    ],
    teaching: [
      [
        'The teaching materials were developed through Math+Code+Art at the ',
        {label: 'UCLA Artificial Intelligence & Visual Computing Lab', href: 'https://www.math.ucla.edu/aivc/'},
        '. The ',
        {label: 'Inner Landscapes chapter', href: 'https://math-code-art.github.io/book/inner-landscapes/'},
        ' brings together the visualizer and random-walk painter. With the open ',
        {label: 'teaching notebooks', href: 'https://github.com/math-code-art/tutorials'},
        ', readers can follow the ',
        {label: 'Neural Music Visualizer', href: 'https://math-code-art.github.io/tutorials/neural-music-visualizer/'},
        ' and random-walk tutorials, change an image or a sound feature, and see what changes on the canvas.',
      ],
    ],
    studio: [
      [
        'Play The Pond Keeps Time, a finished film based on Childe Hassam’s ',
        {label: 'The Little Pond, Appledore', href: 'https://www.artic.edu/artworks/105462'},
        ' (1890), set to ',
        {label: 'Jazz Cafe Music_61Sec', href: 'https://pixabay.com/music/bossa-nova-jazz-cafe-music-61sec-505062/'},
        ' by prettyjohn1. To make a film of your own, bring an artwork, choose up to 30 seconds from a piece of music, and adjust the brushes.',
      ],
    ],
    credits: [
      'Advised by Jiayin Lu and Wanxi Yang.',
      'Worked with Hanyin Coco Zhang.',
    ],
    presentations: [
      {
        heading: 'ACM SIGCSE Virtual 2026',
        action: 'Presented Inner Landscapes as a student speaker in the Math+Code+Art special session.',
        href: 'https://sigcsevirtual2026.acm.org/details/sigcse-virtual-2026-special-sessions/2/Math-Code-Art-An-Initiative-for-Learning-Mathematics-and-Computation-Through-Creativ',
      },
      {
        heading: 'UCLA Program in Computing Spotlight Seminar',
        action: 'Demonstrated an early music-driven neural visualizer to UCLA undergraduates.',
        href: 'https://datax.ucla.edu/news-events/events/program-computing-pic-spotlight-seminar',
      },
    ],
    sources: [
      {kind: 'image', label: 'Cliff Walk at Pourville', href: 'https://www.artic.edu/artworks/14620', note: 'Claude Monet, 1882 · Calm'},
      {kind: 'image', label: 'Poppy Field (Giverny)', href: 'https://www.artic.edu/artworks/4783', note: 'Claude Monet, 1890–91 · Joy'},
      {kind: 'image', label: 'A Marine', href: 'https://www.artic.edu/artworks/68792', note: 'George Inness, c. 1874–75 · Anxiety'},
      {kind: 'image', label: 'Violet and Silver—The Deep Sea', href: 'https://www.artic.edu/artworks/84088', note: 'James McNeill Whistler, 1893 · Loneliness'},
      {kind: 'image', label: 'Near Newport', href: 'https://www.artic.edu/artworks/109228', note: 'John Frederick Kensett, 1869 · Hope'},
      {kind: 'audio', label: 'Abstract Piano', href: 'https://pixabay.com/music/modern-classical-abstract-piano-392339/', note: 'Silentvoice · Calm'},
      {kind: 'audio', label: 'Happy Funky Polka Folk', href: 'https://pixabay.com/music/folk-happy-funky-polka-folk-230649/', note: 'MonolithAudio · Joy'},
      {kind: 'audio', label: 'Intense Orchestral Piece Anxiety and Suspense', href: 'https://pixabay.com/music/modern-classical-intense-orchestral-piece-anxiety-and-suspense-383824/', note: 'u_lz2hatwzm5 · Anxiety'},
      {kind: 'audio', label: 'Acoustic Folk Melancholy - Sunset (Short Version)', href: 'https://pixabay.com/music/folk-acoustic-folk-melancholy-sunset-short-version-299218/', note: 'BreakzStudios · Loneliness'},
      {kind: 'audio', label: 'Documentary Discovery Wide Horizon', href: 'https://pixabay.com/music/celtic-documentary-discovery-wide-horizon-573939/', note: 'alex-morgan · Hope'},
      {label: 'Art Institute of Chicago Open Access', href: 'https://www.artic.edu/open-access/open-access-images', note: 'The source paintings for the five films are available for reuse through the museum’s open-access collection.'},
      {label: 'Pixabay Content License', href: 'https://pixabay.com/service/license-summary/', note: 'The five soundtrack excerpts from Pixabay are used under this license.'},
    ],
  },
];
