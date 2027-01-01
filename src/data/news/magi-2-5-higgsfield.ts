import type { NewsArticle } from '../ai-news';

export const magi25Article: NewsArticle = {
  slug: 'magi-2-5-higgsfield',

  title: '70 References in One Generation: MAGI-2.5 Lands on Higgsfield',

  seoTitle: 'MAGI-2.5 on Higgsfield: 70 References, Pricing & Limits | PYROS',

  description:
    'MAGI-2.5 arrives on Higgsfield with 70 references, video editing and extension. Explore generation limits, credit costs and pricing across platforms.',

  category: 'AI Video',

  publishedAt: '2027-01-01T00:00:00Z',

  author: 'PYROS AI Creative',

  published: true,

  tags: ['MAGI-2.5', 'Higgsfield', 'Sand.ai', 'Seedance 2.5', 'AI Video Generation', 'AI Filmmaking'],

  image: '/images/news/magi-2-5-higgsfield.png',
  youtubeVideoId: 'uJV9o-Dw9W4',

  imageAlt: 'MAGI-2.5 on Higgsfield with multimodal image, video and audio references for AI filmmaking',

  content: [
    {
      blocks: [
        {
          type: 'paragraph',
          text: 'MAGI-2.5 raises the reference limit from 20 to 70 files in a single generation and adds dedicated editing and extension modes for existing footage. Duration and resolution remain at up to 30 seconds and 1080p.',
        },
        {
          type: 'paragraph',
          text: 'Higgsfield has announced the availability of MAGI-2.5, Sand.ai’s latest video generation and editing model, through its web app and API. While Higgsfield describes the release as exclusive, other platforms have also announced access to the model.',
        },
        {
          type: 'paragraph',
          text: 'For AI filmmakers, the most significant change is the amount of reference material that can guide a single generation. Characters, locations, costumes, movement and sound can now be defined through a considerably larger collection of inputs. Existing shots can also be edited or extended without generating an entirely new sequence from scratch.',
        },
      ],
    },

    {
      heading: 'References, Edit and Extend Modes',

      blocks: [
        {
          type: 'paragraph',
          text: 'MAGI-2.5 offers three generation modes on Higgsfield.',
        },
        {
          type: 'list',
          items: [
            {
              label: 'References',
              text: 'Creates a new video from a text prompt, a single image or a combination of images, videos and audio clips.',
            },
            {
              label: 'Edit video',
              text: 'Allows users to modify existing footage through text instructions. Changes can include backgrounds, colors, seasons and other visual elements within a shot.',
            },
            {
              label: 'Extend video',
              text: 'Generates additional footage before or after an existing clip. A Direction setting lets users choose between Prequel and Sequel.',
            },
          ],
        },
        {
          type: 'paragraph',
          text: 'In References mode, the maximum number of files increases from 20 in MAGI-2 to 70 in MAGI-2.5. Each media type has its own independent limit, meaning that uploading 11 videos would exceed the video allowance even if the total number of files remained below 70.',
        },
        {
          type: 'table',
          headers: ['References per generation', 'MAGI-2', 'MAGI-2.5'],
          rows: [
            ['Images', '10', '50'],
            ['Videos', '5', '10'],
            ['Audio clips', '5', '10'],
            ['Total', '20', '70'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Individual references can be tagged directly inside the prompt by typing @ and selecting the corresponding file. Users can then specify which visual or audio element each reference should guide.',
        },
      ],
    },

    {
      heading: 'Reference Duration Limits',

      blocks: [
        {
          type: 'paragraph',
          text: 'The number of reference slots is only part of the picture.',
        },
        {
          type: 'paragraph',
          text: 'According to Chinese technology publication IT Home, MAGI-2.5 also imposes duration limits on video and audio references.',
        },
        {
          type: 'table',
          headers: ['Reference type', 'Maximum files', 'Individual duration', 'Combined duration'],
          rows: [
            ['Images', '50', '—', '—'],
            ['Videos', '10', '2–30 seconds', '30 seconds'],
            ['Audio clips', '10', '2–30 seconds', '30 seconds'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Video and audio references have separate duration allowances.',
        },
        {
          type: 'paragraph',
          text: 'For example, filmmakers using all ten video reference slots would have an average of three seconds available per clip. Alternatively, they could use five six-second clips or three ten-second clips.',
        },
        {
          type: 'paragraph',
          text: 'These limits were reported at the model’s launch. Higgsfield’s published MAGI-2.5 settings table does not independently specify the combined duration limits for reference files.',
        },
      ],
    },

    {
      heading: 'What 70 References Mean for AI Filmmakers',

      blocks: [
        {
          type: 'paragraph',
          text: 'Consider a dialogue scene involving two characters inside a furnished apartment.',
        },
        {
          type: 'paragraph',
          text: 'A filmmaker could provide separate character reference sheets, close-up portraits, wardrobe details, multiple perspectives of the apartment, a spatial blocking diagram, motion references and individual voice samples within the same generation.',
        },
        {
          type: 'paragraph',
          text: 'A possible reference setup might look like this.',
        },
        {
          type: 'table',
          headers: ['Reference material', 'Files'],
          rows: [
            ['Character reference sheets', '2'],
            ['Facial close-ups', '4'],
            ['Wardrobe and accessory details', '4'],
            ['Location perspectives', '6'],
            ['Spatial layout and blocking', '2'],
            ['Props', '3'],
            ['Motion references', '3'],
            ['Voice samples', '2'],
            ['Environmental sound', '1'],
            ['Total', '27'],
          ],
        },
        {
          type: 'paragraph',
          text: 'This example would already exceed the previous model’s total reference allowance, as well as its individual image limit.',
        },
        {
          type: 'paragraph',
          text: 'The additional capacity gives filmmakers more flexibility when defining character identity, environmental continuity, movement and sound within a complex scene.',
        },
        {
          type: 'paragraph',
          text: 'However, a higher reference limit does not necessarily translate into better consistency. How reliably MAGI-2.5 can interpret and follow dozens of simultaneous references remains a question for practical testing.',
        },
      ],
    },

    {
      heading: 'Editing and Extending Existing Footage',

      blocks: [
        {
          type: 'paragraph',
          text: 'According to Higgsfield’s settings table, both Edit and Extend support up to 50 image references and 10 audio references alongside the source video.',
        },
        {
          type: 'paragraph',
          text: 'Edit video accepts a single source clip of up to 30 seconds. Users can describe the changes they want while specifying which elements should remain unchanged.',
        },
        {
          type: 'paragraph',
          text: 'Extend video accepts a source clip between 2 and 30 seconds long. The Total duration control ranges from 4 to 30 seconds, including the original footage.',
        },
        {
          type: 'paragraph',
          text: 'The Prequel option generates footage leading into the source clip, while Sequel continues the action beyond its ending.',
        },
        {
          type: 'table',
          headers: ['Setting', 'References', 'Edit video', 'Extend video'],
          rows: [
            ['Image references', 'Up to 50', 'Up to 50', 'Up to 50'],
            ['Audio references', 'Up to 10', 'Up to 10', 'Up to 10'],
            ['Video input', 'Up to 10 references', '1 source clip', '1 source clip'],
            ['Source clip duration', '—', 'Up to 30 sec', '2–30 sec'],
            ['Output duration control', '4–30 sec', 'None', '4–30 sec total'],
            ['Aspect ratio control', 'Yes', 'No', 'No'],
            ['Direction', '—', '—', 'Prequel / Sequel'],
            ['Audio', 'On / Off', 'On / Off', 'On / Off'],
          ],
        },
      ],
    },

    {
      heading: 'Clip Length, Resolution and Audio',

      blocks: [
        {
          type: 'paragraph',
          text: 'The maximum output duration and resolution remain unchanged from MAGI-2. New clips can run from 4 to 30 seconds at 1080p.',
        },
        {
          type: 'paragraph',
          text: 'In References mode, the available aspect ratios are Auto, 21:9, 16:9, 4:3, 1:1, 3:4 and 9:16. A fixed seed option is also available under Advanced settings.',
        },
        {
          type: 'paragraph',
          text: 'Producing a sequence longer than 30 seconds still requires multiple generations assembled in a video editor.',
        },
        {
          type: 'paragraph',
          text: 'Audio is optional across all three modes. With Audio enabled, Higgsfield says MAGI-2.5 can generate synchronized dialogue, music, sound effects and environmental ambience. Disabling Audio produces a silent clip.',
        },
        {
          type: 'paragraph',
          text: 'Sand.ai also highlights improvements in instruction following, complex composition, spatiotemporal consistency and stability across longer generations. The company describes multimodal referencing, precise editing and autonomous camera planning as key capabilities of the model.',
        },
        {
          type: 'paragraph',
          text: 'These performance claims have not yet been independently tested by PYROS AI Creative.',
        },
      ],
    },

    {
      heading: 'Is MAGI-2.5 Exclusive to Higgsfield?',

      blocks: [
        {
          type: 'paragraph',
          text: 'Higgsfield describes MAGI-2.5 as exclusively available on its platform, both through its web application and API.',
        },
        {
          type: 'paragraph',
          text: 'However, VidMuse also lists MAGI-2.5 as available in its video creation tool.',
        },
        {
          type: 'paragraph',
          text: 'In China, JD Cloud announced the integration of MAGI-2.5 into its Lingjing AIGC platform and JoyMaaS model service at the model’s domestic launch on December 30, 2026.',
        },
        {
          type: 'paragraph',
          text: 'Sand.ai’s domestic API platform also supports MAGI-2.5 for developers, according to IT Home.',
        },
        {
          type: 'paragraph',
          text: 'The scope of Higgsfield’s exclusivity claim remains unclear. It is unclear whether the arrangement is limited to specific markets, distribution channels or a launch window.',
        },
      ],
    },

    {
      heading: 'Is MAGI-2.5 Open Source?',

      blocks: [
        {
          type: 'paragraph',
          text: 'Sand.ai has released the model weights and inference code for the previous generation, MAGI-2, through Hugging Face and GitHub.',
        },
        {
          type: 'paragraph',
          text: 'MAGI-2 is distributed under the MAGI Model Community License Agreement v1.0, which permits non-commercial use under its stated conditions.',
        },
        {
          type: 'paragraph',
          text: 'Commercial use requires a separate written license from Sand.ai, regardless of the scale of the project or the revenue generated. The restriction also covers commercial use of outputs generated under the community license.',
        },
        {
          type: 'paragraph',
          text: 'These licensing conditions are particularly relevant to filmmakers planning to run the downloadable model locally for monetized YouTube content, advertising or commercial productions.',
        },
        {
          type: 'paragraph',
          text: 'As of January 1, 2027, no official downloadable model weights or open-source distribution for MAGI-2.5 could be found.',
        },
      ],
    },

    {
      heading: 'How Much Does MAGI-2.5 Cost on Higgsfield?',

      blocks: [
        {
          type: 'paragraph',
          text: 'During a pricing check conducted by PYROS AI Creative, the Higgsfield generation interface displayed a cost of 12.5 credits for a five-second MAGI-2.5 video in References mode, with a 16:9 aspect ratio and Audio enabled.',
        },
        {
          type: 'paragraph',
          text: 'That works out at 2.5 credits per second, matching the previously published web rate for MAGI-2.',
        },
      ],

      image: '/images/news/magi-2-5-higgsfield-pricing.png',

      imageAlt:
        'MAGI-2.5 pricing on Higgsfield showing 12.5 credits for 5 seconds and 75 credits for 30 seconds with audio enabled',

      caption:
        'MAGI-2.5 generation costs on Higgsfield. Both tests used References mode, a 16:9 aspect ratio and Audio enabled. Screenshots by PYROS AI Creative, January 1, 2027.',
    },

    {
      blocks: [
        {
          type: 'paragraph',
          text: 'At the time of writing, Higgsfield’s published MAGI-2.5 guide lists a higher credit cost than the generation interface displayed during our check. The figures below use the rate observed directly in the web application.',
        },
        {
          type: 'paragraph',
          text: 'According to Higgsfield’s official pricing documentation, the Plus subscription includes 1,200 monthly credits at $59 per month, equivalent to approximately $0.049 per credit.',
        },
        {
          type: 'paragraph',
          text: 'At the verified rate of 2.5 credits per second, a 30-second MAGI-2.5 generation costs 75 credits, equivalent to approximately $3.69 on the Plus monthly subscription.',
        },
        {
          type: 'table',
          headers: ['Video duration', 'Credits', 'Estimated cost (USD)'],
          rows: [
            ['5 seconds', '12.5', '$0.61'],
            ['10 seconds', '25', '$1.23'],
            ['15 seconds', '37.5', '$1.84'],
            ['20 seconds', '50', '$2.46'],
            ['25 seconds', '62.5', '$3.07'],
            ['30 seconds', '75', '$3.69'],
          ],
        },
        {
          type: 'paragraph',
          text: 'The five-second and thirty-second generation costs were verified directly in the Higgsfield interface. Intermediate durations are calculated using the observed rate of 2.5 credits per second. Monetary amounts represent the equivalent value of subscription credits.',
        },
        {
          type: 'paragraph',
          text: 'At this rate, a monthly allowance of 1,200 credits would cover approximately 96 five-second generations or 16 thirty-second generations.',
        },
        {
          type: 'paragraph',
          text: 'All Higgsfield cost estimates use the standard Plus monthly subscription in US dollars. Annual billing and seasonal promotions may reduce the effective cost per generation. Subscription prices may vary by region.',
        },
      ],
    },

    {
      heading: 'MAGI-2.5 vs. Seedance 2.5 Pricing',

      blocks: [
        {
          type: 'paragraph',
          text: 'For filmmakers already using Higgsfield, the difference in generation costs between MAGI-2.5 and Seedance 2.5 is substantial.',
        },
        {
          type: 'paragraph',
          text: 'At 1080p, Seedance 2.5 costs 80 credits for five seconds and 480 credits for 30 seconds, based on the pricing checked by PYROS AI Creative.',
        },
        {
          type: 'table',
          headers: ['Duration', 'MAGI-2.5', 'Seedance 2.5'],
          rows: [
            ['5 seconds', '12.5 credits', '80 credits'],
            ['10 seconds', '25 credits', '160 credits'],
            ['15 seconds', '37.5 credits', '240 credits'],
            ['30 seconds', '75 credits', '480 credits'],
            ['Estimated cost per second', '$0.12', '$0.79'],
            ['Estimated cost per 30 seconds', '$3.69', '$23.60'],
            ['Full 30-second clips per 1,200 credits', '16', '2'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Cost estimates use the Higgsfield Plus monthly subscription at $59. MAGI-2.5 pricing was verified directly for both five-second and thirty-second generations. Intermediate durations are calculated from the observed rates.',
        },
        {
          type: 'paragraph',
          text: 'Based on these figures, Seedance 2.5 consumes 6.4 times as many credits as MAGI-2.5 for the same output duration.',
        },
        {
          type: 'paragraph',
          text: 'The difference could make MAGI-2.5 an attractive option for filmmakers who need multiple takes, scene variations or extensive pre-production testing.',
        },
        {
          type: 'paragraph',
          text: 'Whether those savings translate into a lower cost per usable shot will ultimately depend on generation quality, consistency and the number of attempts required to achieve the intended result.',
        },
      ],
    },

    {
      heading: 'MAGI-2.5 Pricing Across Platforms',

      blocks: [
        {
          type: 'paragraph',
          text: 'VidMuse advertises a standard rate of $0.08 per output second, billed in credits.',
        },
        {
          type: 'paragraph',
          text: 'A limited-time New Year promotion reduces the advertised rate to $0.01 per second between 11 AM and 6 PM Pacific Time each day through January 2, 2027.',
        },
        {
          type: 'paragraph',
          text: 'In China, Sand.ai’s domestic API is reportedly priced at 0.5 yuan per second of 1080p output for real-time generation and 0.3 yuan per second for batch generation.',
        },
        {
          type: 'paragraph',
          text: 'Reference video input is charged separately at 0.3 yuan per second for real-time requests and 0.18 yuan per second for batch requests. Image references are temporarily free, according to IT Home.',
        },
        {
          type: 'table',
          headers: ['Platform', 'Rate', 'Approx. USD/sec', '30-second clip'],
          rows: [
            ['Higgsfield Plus monthly', '2.5 credits/sec', '$0.12', '$3.69'],
            ['VidMuse standard', '$0.08/sec', '$0.08', '$2.40'],
            ['VidMuse New Year promotion', '$0.01/sec', '$0.01', '$0.30'],
            ['Sand.ai domestic API, real-time', '¥0.50/sec', '$0.07', '$2.14'],
            ['Sand.ai domestic API, batch', '¥0.30/sec', '$0.04', '$1.29'],
            ['JD Cloud Lingjing / JoyMaaS', 'Not independently verified', '—', '—'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Higgsfield figures represent the estimated value of included subscription credits, based on 1,200 monthly credits. VidMuse figures reflect advertised output rates. Sand.ai API estimates exclude additional video input charges. Yuan conversions use an illustrative exchange rate of 7 yuan per US dollar.',
        },
        {
          type: 'paragraph',
          text: 'Prices may vary depending on subscription offers, generation settings, geographic availability and additional input charges. The comparison covers published and observed generation rates. Output quality and generation reliability have not been independently benchmarked across these platforms.',
        },
        {
          type: 'paragraph',
          text: 'Last fact-checked January 1, 2027. Higgsfield generation credit costs were checked directly by PYROS AI Creative. Sand.ai’s domestic API pricing and reference duration limits are based on reporting by IT Home. Pricing, promotional offers and model availability are subject to change.',
        },
      ],
    },
  ],

  sources: [
    {
      label: 'Higgsfield — MAGI-2.5 Features, Settings and Pricing',
      url: 'https://higgsfield.ai/blog/magi-2-5-on-higgsfield',
    },
    {
      label: 'Higgsfield — MAGI-2.5 Model Page',
      url: 'https://higgsfield.ai/magi/2-5',
    },
    {
      label: 'Higgsfield — Subscription Plans and Pricing',
      url: 'https://higgsfield.ai/pricing',
    },
    {
      label: 'Higgsfield — Pricing Explained: Plans, Credits and What’s Included',
      url: 'https://higgsfield.ai/blog/higgsfield-pricing-explained',
    },
    {
      label: 'Higgsfield — How Much Does It Cost to Make an AI Video in 2026?',
      url: 'https://higgsfield.ai/blog/how-much-does-ai-video-cost-2026',
    },
    {
      label: 'Sand.ai — Official MAGI-2.5 Overview',
      url: 'https://sand.ai/',
    },
    {
      label: 'Sand.ai — MAGI-2 Official GitHub Repository',
      url: 'https://github.com/SandAI-org/MAGI-2',
    },
    {
      label: 'Sand.ai — MAGI Model Community License Agreement v1.0',
      url: 'https://github.com/SandAI-org/MAGI-2/blob/main/LICENSE',
    },
    {
      label: 'Sand.ai — MAGI-2 Model Weights on Hugging Face',
      url: 'https://huggingface.co/sand-ai/MAGI-2',
    },
    {
      label: 'VidMuse — MAGI-2.5 on VidMuse',
      url: 'https://vidmuse.ai/blog/magi-2-5-on-vidmuse',
    },
    {
      label: 'VidMuse — MAGI-2.5 New Year Special',
      url: 'https://vidmuse.ai/blog/magi-2-5-new-year-special',
    },
    {
      label: 'IT Home — MAGI-2.5 Launch, Reference Limits and API Pricing',
      url: 'https://www.ithome.com/1/049/695.htm',
    },
    {
      label: 'Yicai — MAGI-2.5 Launch on JD Cloud Lingjing',
      url: 'https://www.yicai.com/news/103512972.html',
    },
    {
      label: 'JD Cloud Developers — MAGI-2.5 Integration with JoyMaaS',
      url: 'https://www.cnblogs.com/Jcloud/articles/24120714',
    },
  ],
};
