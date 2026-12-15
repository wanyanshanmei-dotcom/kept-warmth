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
          'Can a stranger bring a little warmth into your life? I started thinking about that during finals in my first year. I saw the notes students in my residence hall were leaving before exams. I wanted to offer someone that same kindness.',
          'I wondered what might help a stranger feel comfortable opening up to me. Sometimes it feels easier to say hello to a dog or a cat than to the stranger standing beside it. That gave me the idea to put a pot of daffodils in our lounge. I named it Albert and invited my neighbors to write to it.',
        ],
      },
      {
        id: 'exchange',
        heading: 'How the exchange worked',
        body: [
          'Beside Albert, I left two boxes, candy in a paper lantern, and a handwritten invitation. It asked neighbors to share one small thing that had made them happy that day. They left their notes in the first box. I read each one, wrote back by hand as Albert, and left the reply in the second box for them to pick up.',
        ],
      },
      {
        id: 'reflection',
        heading: 'What I noticed',
        body: [
          'I’d asked my neighbors to tell Albert about one small thing that had made them happy that day. I was surprised when some wrote about their worries. It can be hard to tell even a close friend what’s troubling you. What made it easier to tell a flower?',
          'I never told the writers who I was. They knew me only as Albert, and they could leave their own notes unsigned. Someone could tell me about a hard day, and if we passed each other in the hall, I might have no idea they’d written to me. I think that little bit of distance helped people let their guard down.',
          'I’d hoped to offer my neighbors a little warmth. When someone trusted Albert with a worry, I felt some of that warmth come back to me.',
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
      {label: 'GitHub', href: 'https://github.com/wanyanshanmei-dotcom/light-the-warmth'},
    ],
    guide: {
      intro: 'In the studio, choose a place in your own photograph and leave a memory there.',
      steps: [
        'Select Add a photo. Choose how many memories will reveal the whole photograph, then select Choose photo. The starting number is 100.',
        'Tap a part of the portrait. Write a note, attach a photo, or do both, then select Save & light.',
        'Select a lit part again to read the memory you left there. Use Edit on the memory card to change it.',
      ],
      figure: {
        file: 'warmth-voronoi-studio.webp',
        alt: 'The studio with the original seaside photograph, its softened portrait, and the Add a memory dialog.',
      },
    },
    sections: [
      {
        heading: 'How it began',
        body: [
          'On a hard day, it can feel like there’s nothing good to hold on to. After an argument with a friend, it’s easy to feel lonely and forget all the good times you’ve had together.',
          'I made this piece as a place to keep those memories. A picture with a friend can bring back a good day. A photo of myself as a child reminds me how many good memories I already have. When I look back at those days, the world feels a little less bleak.',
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
      {label: 'Georges Voronoï’s original paper (1908)', href: 'https://doi.org/10.1515/crll.1908.134.198', note: 'The original geometric work behind the Voronoi diagram.'},
    ],
  },
  {
    id: 'a-walk-across-time',
    title: 'A Walk Across Time',
    summary: 'Hear your life alongside Su Shi’s at the same ages, as a duet for piano and flute.',
    links: [
      {label: 'Try A Walk Across Time', href: 'https://wanyanshanmei-dotcom.github.io/a-walk-across-time/'},
      {label: 'GitHub', href: 'https://github.com/wanyanshanmei-dotcom/a-walk-across-time'},
    ],
    guide: {
      intro: 'Start with one moment that changed something for you. The project places it beside Su Shi’s story at the same age and turns the two timelines into music. Su Shi’s chronology gives you all 35 events, including ones outside the duet’s age range.',
      steps: [
        'Open Write my story and enter your name.',
        'Enter your age at the time, rate how it feels in hindsight, and select Save entry. The title and notes are optional.',
        'Open Your entries to review, edit, or delete saved entries. Press Play to hear your piano beside Su Shi’s flute.',
        'Select Imagine a future to see one possible path beyond your last entry. Press Play to hear where the music goes next.',
      ],
      figure: {
        file: 'walk-guide-timeline.webp?v=story-editor',
        alt: 'The story editor shows the name, age and feeling fields alongside saved entries.',
      },
    },
    sections: [
      {
        heading: 'How it began',
        body: [
          'When I moved to Shanghai for an internship, I missed having someone to talk to. In Walden, Thoreau put words to a wish of mine to spend time away from the city. It felt like being understood by someone I could never meet.',
          [
            'I chose Su Shi because I wanted to see how someone else lived through the ups and downs of life. He was sent into exile in Huangzhou, where he kept writing, spent time with friends, and wrote about cooking pork. His name is still tied to ',
            {label: 'Dongpo pork', href: 'https://www.fcdc.org.tw/en-us/summary-detail/-i.43'},
            '. I think about how he kept finding things to enjoy when life was hard. Even someone we remember centuries later had bad years. His story makes me think about what it means to stay hopeful through them.',
          ],
          'What was Su Shi doing when he was my age? The project puts two lives on that same age scale and turns the curves into music. Hearing them together felt like having him along for a stretch of the way.',
          'When I listened to the duet, the rises and falls were what made it interesting. A low point could change how the next phrase sounded. It made me wonder if the ups and downs of a life are a kind of art, too.',
        ],
      },
    ],
    methodSteps: [
      {title: 'Put two lives on the same age scale', body: 'Each event has an age and a height. The height shows how that event felt, or how the artist reads it in Su Shi’s case. Of 35 historical stories in the project, 19 shape his curve. Visitors choose their own events and heights. A smooth line connects each set of points while preserving its peaks and dips.'},
      {title: 'Read the shape as a musical phrase', body: 'The default duet has eight four-beat bars. In each age interval, the height of a curve sets the approximate pitch range, and its shape tells the melody to rise, fall, reach a peak, dip, or stay level. The notes come from C, D, E, G, and A and favor tones in the current chord. The usual rhythm is short, short, long.'},
      {title: 'Add expression to a phrase', body: 'The score can give an event a rest, echo, or accent. A rest adds a pause, an echo repeats the opening, and an accent strengthens the first note.'},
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
      {label: 'Try Inner Landscapes Studio', href: 'https://wanyanshanmei-dotcom.github.io/inner-landscapes-studio/'},
      {label: 'Book', href: 'https://math-code-art.github.io/book/coordinate-networks-cppn/'},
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
        '.',
      ],
      [
        {label: 'Chapter 4 · Coordinate Networks and CPPNs', href: 'https://math-code-art.github.io/book/coordinate-networks-cppn/'},
        ' shows how to build a neural network that predicts colors from a position and the music.',
      ],
      [
        {label: 'Chapter 5 · Random-Walk Painting with Neural Guidance', href: 'https://math-code-art.github.io/book/random-walk-painting/'},
        ' explains how a random walk moves the brush and turns those colors into strokes.',
      ],
      [
        {label: 'Chapter 11 · Inner Landscapes', href: 'https://math-code-art.github.io/book/inner-landscapes/'},
        ' shows how we put the color and movement together to make the films.',
      ],
      [
        'The ',
        {label: 'Studio code is on GitHub', href: 'https://github.com/wanyanshanmei-dotcom/inner-landscapes-studio'},
        ' so you can run it and try changes yourself.',
      ],
    ],
    studio: [
      'To make a film of your own, bring an artwork and choose up to 30 seconds from a piece of music. Adjust the brushes if you like, then select Generate video.',
    ],
    credits: [
      'Advised by Jiayin Lu and Wanxi Yang.',
      'Worked with Hanyin Coco Zhang.',
    ],
    outcomes: [
      {
        heading: 'Inner Landscapes',
        action: 'Student talk in the Math+Code+Art special session at ACM SIGCSE Virtual 2026.',
        href: 'https://sigcsevirtual2026.acm.org/details/sigcse-virtual-2026-special-sessions/2/Math-Code-Art-An-Initiative-for-Learning-Mathematics-and-Computation-Through-Creativ',
      },
      {
        heading: 'Visualizing Music with Neural Networks',
        action: 'UCLA PIC Spotlight Seminar, January 21, 2026. A demo of how a neural network uses music to animate a reference image.',
        href: 'https://datax.ucla.edu/news-events/events/program-computing-pic-spotlight-seminar',
      },
      {
        heading: 'Math+Code+Art book',
        action: 'I contributed to this forthcoming book from World Scientific.',
        href: 'https://math-code-art.github.io/news/',
      },
      {
        heading: 'Algorithmic Forms',
        action: 'I contributed Inner Landscapes to this upcoming exhibition at the Oceanside Museum of Art, scheduled for August 2027 to February 2028.',
        href: 'https://math-code-art.github.io/news/',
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
