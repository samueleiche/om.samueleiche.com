<br>

<h3 align="center">Sati Bell</h3>

<p align="center">
    The sound of remembering.
</p>

<p align="center">
    App available online at <b><a href="https://bell.facingmind.com">bell.facingmind.com</a></b>
</p>

<br>

<!-- about:start -->

Sati Bell rings a singing bowl at an interval you choose, over and over, until you stop it. Each time it sounds, it is an invitation to pause, breathe and come back to where you are.

That is the whole app. The rest of this page is about why something so small is worth doing.

## The name

**Sati** is the Pali word usually translated as _mindfulness_. Its older, more literal sense is _remembering_. This does not mean recalling the past. It means keeping in mind what you are doing and what you meant to be doing.

Ṭhānissaro Bhikkhu compares it to following a road. Mindfulness keeps your attention on the road to the mountain, instead of on glimpses of the mountain or on the side paths that lead away from it.

Mindfulness comes out of the gradual cultivation of well-being and virtue, together with a close familiarity with your mental landscape. In Sanskrit this cultivation is called _bhāvanā_. Tibetans translated it as _gom_, a word that also means familiarization. In English, both are usually translated as _meditation_. Mindfulness is remembering, wherever you are, what you have cultivated and come to know.

So a _sati bell_ is a remembering bell. For now the bell reminds you. With practice, you remind yourself.

## Why a bell

> The opposite of mindfulness is forgetfulness. — Thich Nhat Hanh

Left alone, the mind wanders. Attention swings from one thought to the next the way a monkey swings from branch to branch. Working at a computer makes it worse. Hours go by and you forget you have a body, let alone that you are breathing.

The difficulty is that forgetfulness cannot notice itself. You only find out you were lost at the moment you come back. In the beginning that moment rarely arrives on its own, so it helps to have something outside you that makes it arrive.

In Plum Village, the monastery founded by Thich Nhat Hanh, this is the role of the **bell of mindfulness**. When a bell sounds, whether it is the temple bell, a clock chiming or a telephone ringing, everyone stops what they are doing and takes a few breaths in full awareness. Then they carry on. This app is that bell, for wherever you happen to be.

## When the bell sounds

Decide in advance what you will do, and then do it, as best you can, every time.

A simple plan:

1. **Stop.** Let go of what you are doing, just for a minute.
2. **Breathe.** Take three breaths and feel each one.
3. **Check in.** Notice your posture. Relax the eyes, forehead, jaw, neck and shoulders. Notice how your mind is right now, clouded or clear, without judging it.
4. **Return.** Go back to your task, or to the task you meant to be doing before you drifted.

That is all there is to it, and it takes less than a minute.

**A word of warning.** After a while the mind learns to bargain: _just this once I'll keep working._ A few weeks later you no longer hear the bell at all. This happens to everyone, and it is not a failure. You can renew the intention to stop at any time. If the bell has become background noise, choose a longer interval, or use it for one part of the day only, and start again from there.

Start small for the same reason. Get used to the routine first, then increase gradually.

## Short moments, many times

> The training in recognizing mind essence is this: short moments repeated many times. There is no other way. — Tulku Urgyen Rinpoche

A habit of mindfulness begins with commitments small enough to keep. A short pause is easy to make genuine. A long one, forced, tends to turn dull or restless, and then it is a pause in name only.

What matters is the repetition. Each pause is a brief state of calm, and it passes. Repeated many times a day, over months, the states begin to settle into traits. The mind becomes a little steadier and catches itself a little sooner. It works the way exercise does. No single repetition changes much, and the repetitions together change a great deal.

It also helps to remember what is being trained. Most of the quality of our experience comes from the quality of attention we bring to it, not from the thing we are attending to. That is good news, because attention is something we can work on from our own side, in any situation.

## Ways to use it

#### Through the day

Set a longer interval, 20, 30 or 60 minutes, and leave it running while you work, study, cook or teach. Meditation teachers often advise checking your posture throughout the day and treating idle moments, in a queue or at a bus stop, as time for practice rather than time lost. With the bell running, you don't have to remember to do it.

#### For meditation

> Mind is the child, mindfulness is the parent. — Ajahn Chah

Formal sitting needs very little equipment, but a recurring bell is useful in a few ways:

- **Posture check.** Each bell is a cue to scan the body for tension and to straighten up.
- **Remindfulness.** If the mind has wandered or gone dull, the bell brings you back to your original intention.
- **Undivided attention.** With a timer running you don't have to wonder how long you have been sitting or when to stop. You can put that monitoring down and give your whole attention to practice.
- **Stopping early.** End the session while interest is still high, instead of waiting for discomfort or boredom. Leaving a little early makes it easy to want to come back tomorrow.

Sitting practice keeps the basic skill sharp, but the skill is meant for the rest of your day. In Plum Village there may be only one hour of formal sitting scheduled each day, for this reason. The bell is one way to carry the practice off the cushion.

#### For a beautiful mind

> Every half hour, think to yourself: "I hope others can be happy." You can think that interchangeably with: "I hope they can all be free from suffering."\
> — Khyentse Norbu

Instead of following the breath, use it to turn your mind toward the good of others. Mahayana Buddhism calls this attitude _bodhicitta_ and regards it as the highest motivation. Whatever you are in the middle of, the bell is a chance to think: _may my activities, in their own way, serve the welfare of all beings._ A moment of goodwill every half hour is small, but as long as you are willing to do this, it is impossible that no result will come.

#### For anything else

You can also use it to timebox work, steep tea, remind yourself to stand up and stretch, or signal a classroom. It is a bell. Use it however it helps.

<!-- about:end -->

## Features

- **Cross-Platform**: Runs in any widely-used browser on mobile or desktop.
- **Installable**: Behaves like a native app once added to your home screen or desktop.
- **Offline Access**: Works without an internet connection.
- **Minimal Design**: Simple, focused, and meaningful screens.

#### Notes on usage

Browsers save memory by suspending inactive tabs, which silences the timer. On desktop, install the app (recommended) or add the site to your browser's Memory Saver exceptions.

On mobile, the app may go idle when it is in the background or the screen is off, because of system optimizations and [PWA constraints](https://bugs.chromium.org/p/chromium/issues/detail?id=889077). To help with this, the app uses the [Screen Wake Lock API](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API) to keep the screen on while the timer runs. Keeping the screen on uses more battery.

#### Screenshots

<table>
    <tr>
        <td>
            <img src="./screenshots/screenshot-android.jpg" />
        </td>
        <td>
            <img src="./screenshots/screenshot-windows.jpg" />
        </td>
    </tr>
</table>

## Development

```bash
# clone repo
git clone https://github.com/samueleiche/bell.facingmind.com.git

# install dependencies
npm i

# run app at https://localhost:5173
npm run dev
```

<!-- about:start -->

## Credits

- Inspired by:
    - Thich Nhat Hanh's _Bell of Mindfulness_
    - Futureproof's _Awareness_
- Sound effect: Ben Burnes
- Bowl image: SivanaSpirit
- Background images: Geran de Klerk, Bahman Farzad, Otaka Photos

## Sharing the gift of mindfulness

Sati Bell is free to use and [open source](https://github.com/samueleiche/bell.facingmind.com). I made it with my own well-being in mind and believe it can benefit anyone. Please feel free to share it with whoever may find value in it.

<!-- about:end -->

## Licence

The [code](https://github.com/samueleiche/bell.facingmind.com) is licensed under [MIT](./LICENCE).
