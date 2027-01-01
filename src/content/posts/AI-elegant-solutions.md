---
title: "AI: Elegant solutions, fatigue, and other topics"
description: "A few reflections"
date: 2026-12-31
tags: ["AI", "design", "productivity"]
size: M
---

*A few reflections*

### Lack of elegant solutions

AI lacks elegance. I was trying to re-design umbrellas and tea kettles using Fable 5.2 and Astra 6.3. I highlighted problems with existing products - umbrellas get difficult to control in really high wind speeds, and I needed a handle that could handle the torque. I started with a proper brief and plan. Yet, Astra gave me contraptions like these. I hate them with all my heart.

![Four AI-generated umbrella concepts: shoulder rest, hip socket, open yoke and sling](/images/posts/ai-elegant-solutions/umbrella-concepts.webp)

It is very easy for AI to generate something. To be additive all the time. But, true elegance is about adding something, removing something else, and presenting in a way that just makes sense. A Mini Cooper is elegance. Dyson's products are elegance. iPhone is elegance. User-facing bots need several attempts or guidance to add, subtract (especially subtract), and tinker till they reach a place that feels just right.

This tendency to be overly additive paints a scary picture for policy documents. In an AI-native company I know, the holiday and reimbursement policy was immensely complex to follow, with several conditions attached to reimbursement. Instead of the overly complex 100-page policy, the sensible policy here should be "just discuss with your manager or use your judgement as per these guidelines". I heard of some PE company that edited its contracts to be overly complex (we will pay you only if impractical conditions X1, X2 and X3 get met). I fear for the day AI writes all of public policy, and complicates global taxation to the point that only AI agents remain capable of handling the complexity.

AI also tends to be a good critic, but an average writer, because critiquing is about tearing it apart with as many points as possible (or adding more points). Good writing is about editing and reducing.

![Tweet by Dwarkesh Patel: AIs suck at writing, yet nearly everything is clearer and easier to understand when an LLM explains it](/images/posts/ai-elegant-solutions/dwarkesh-tweet.png)

### Easy to start, exhausting to finish

It is still both exciting and exhausting to work with AI. Exciting because you feel like you are really close to your final artefact (code, ppt, document etc.). Exhausting because expectations have kept pace with model improvements, and decision fatigue is real. Judging from my feed on X (Twitter), and some anecdotes, it feels like more people want to take a break from AI during Christmas break this year than last year.

But it is also easier to get started with AI. However, finishing the last 10% takes every single circulating glucose molecule's worth of energy. At the end of the day, you might accomplish more, but you feel more depleted.

![Sketch comparing a day with AI and without AI: with AI, more tasks get done but energy drains faster](/images/posts/ai-elegant-solutions/energy-with-and-without-ai.webp)

### Vibe coding enters its utility era

"Oh I just vibe coded an app for my grocery list" is no longer impressive (phew, finally!) in tech or tech-adjacent circles. Vibe coding quizzes, CRUD apps, and basic interfaces is as easy as creating a document. Lenny summarised it aptly with this tweet:

![Tweet by Lenny Rachitsky: looking at someone's vibe-coded app is like looking at photos of other people's kids](/images/posts/ai-elegant-solutions/lenny-tweet.png)

In addition, apps have exploded while revenue from apps has declined, and so have downloads:

![Chart titled Nobody Wants Your Vibe Coded App: app releases up 316% over five years, downloads down 7%](/images/posts/ai-elegant-solutions/vibe-coded-app-releases.webp)

I see fitness studios and restaurants around me upgrading their digital signage with tell-tale signs of vibe-coded front-end software. Thanks to the ultra-small mono font used by Claude in my fitness studio, my eyes get a strong workout too as I squint to find out the next ~~exercise~~ punishment.

I have cancelled almost all vibe coding subscriptions this year (Replit, Lovable etc.). Even though I was impressed by Lovable's growth, I have doubts about the prospects of pure vibe coding platforms.

But the habit of vibe coding and creating non-scalable software will survive. Take the case of apps that you create for yourself or your family. It's just them who use it. The PMF stays strong because of the IKEA effect (and forced adoption). You LOVE your app; your family has no choice. Also, no one can serve your very specific workflows in your family or work for a few dollars. And because vibe-coded artefacts sometimes explain or demo concepts better than a document can, the habit will survive.

This reminds me of my experience with PowerPoint. When I was introduced to PowerPoint at the age of 9, I made tons of 2-3 slide presentations with special effects, transitions and clip art. All garbage, but I enjoyed tinkering with it. After a while, I stopped because it was nothing more than an exercise in vanity. I used it later in uni or school to present larger decks of actual value. It seems like even vibe coding is moving to its utility era.

### Opportunity for AI adoption

Beyond the bubble of X (Twitter), there is an audience (think LinkedIn, WhatsApp and potentially your parents) that is unaware of the full depth and breadth of possibilities. They don't know that ChatGPT can connect to ElevenLabs and do magical things with voice, video and presentations. A hospital might not know that scheduling apps are super easy to build, and need fewer people to manage. And that's why there is still a HUGE opportunity to deploy AI in medium-sized or smaller businesses that are slightly behind the adoption curve.

### The AI leverage equation

I am trying to formulate an AI leverage equation.

Leverage is what your work is worth, minus the damage it does, per hour you put in:

<math display="block"><mi>L</mi><mo>=</mo><mfrac><mn>1</mn><mi>H</mi></mfrac><munderover><mo>&#x2211;</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mrow><mo>(</mo><msub><mi>G</mi><mi>i</mi></msub><mo>&#x2212;</mo><mfrac><msub><mi>d</mi><mi>i</mi></msub><mrow><mn>1</mn><mo>&#x2212;</mo><msub><mi>k</mi><mi>i</mi></msub></mrow></mfrac><mo>)</mo></mrow></math>

- *n* = number of artefacts
- *i* = any one of them, from 1 to *n*
- *G<sub>i</sub>* = the good that artefact *i* does
- *d<sub>i</sub>* = the direct damage it does (often zero, sometimes enormous)
- *k<sub>i</sub>* = how many further bad pieces each bad piece causes (below 1)
- *H* = hours you put in, including checking

![Bar chart of good done, damage done and leverage. Before AI: +0.75, -0.25, leverage +0.5. AI flat out: +2.1, -3.5, leverage -1.4. AI, fewer and better: +2.0, -0.2, leverage +1.8](/images/posts/ai-elegant-solutions/leverage-three-scenarios.svg)

*Illustrative numbers*

More on this later!
