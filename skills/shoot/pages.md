# Pages, posters and slides

What decides the result, most important first. It comes from 189 blind reviews of pages for five small businesses.

**Ask** what you cannot know: what happens after someone gets in touch; who speaks, one person or a team; which names, photos and exact colours you may use (a name in Git's settings is not given for the page); what the page must never look like; and its language, if that is unclear.

## Settle this in the prompt, in at most 400 words

- **The moment.** The first picture shows one real moment where the customer or the owner is: a place, an hour, something happening, the thing on offer in use, with details from the user's facts. Cover all words: a stranger can still say in one sentence what happens, where, and what is on offer.
- **The object.** One thing from that moment carries the message: a signed note, the shop's sign, the bill, the crate. At the top it shows finished words that state a true fact. If the offer makes something, such as a list, a bill or a plan, the object is that thing, filled in with figures that add up, not with labels. It comes back changed once in the middle and once at the end, no more, and the change tells the story: a dripping tap at the top, a dry sink with a cup of tea at the end. If a competitor could use it unchanged, find another.
- **The headline**, at most ten words: what the customer gets or is spared, with one concrete object, place or moment from their life, true when read literally, and clear about what is sold. If it still works under a competitor's name, rewrite it.
- **The voice.** The owner speaks as "I", or as "we" if they are several, and gives name and role. Two to four dry or warm lines, each tied to a given fact. No "he" or "she" about the owner.
- **The proof.** On the first screen stands one number or fact, with its limit if it is an estimate. The best quote comes once on the whole page: whole, big, in the first half, with the person's name, role and place if allowed. Nothing before it uses or retells it, not even the headline.
- **What happens next.** The one thing that surely follows the contact. Name a reply time, a fixed appointment or a routine only if the user gave it; "you decide" does not allow you to promise it.

In the summary, list the fonts you will download and "a small test driver, if this machine has none".

## The first phone screen, 375 by 740 pixels

Whole and uncut: name of the business, headline, picture, what it is and for whom, place, date, price, one proof, main button, second way to get in touch. If there are two or three offers, each stands there with its price. A limit, such as the area served, only if the user gave it.

**It feels calm.** Between the headline and the first button stand at most three blocks of text of at most two lines. If it is tight, cut words, never elements. Explanations, doubts and a second proof come below. The gap between groups is at least twice the gap inside one.

- The price is the biggest text after the headline and stands there once, in the text or in the picture, with what it covers. If the reader is worried or ashamed, the reassurance is bigger and comes first.
- The main button is filled, full width, and says in one line what the customer wants, how it reaches you, and the day or "free": "Text us for a box on Thursday". A button that rings shows the number. The second way is outlined, full width, and shows the real number or address. Never more than two filled buttons together.
- If they must leave a number or address, its labelled field stands above the button, here and at the end.
- On a computer the column beside the picture holds the same and nothing more, in text of 18 to 20 pixels.

## The rest, at most five parts

- **Right below**, on a background of its own: one or two full sentences on what they send or do, which app opens, and what happens next, without "or". Beside it the most awkward reason to hesitate, in their own words, with an honest answer.
- **Then what convinces:** a scene from the customer's own day that shows what the present way costs them, the quote, and why this beats what they do now, with the user's own comparison. The good result is the heading; its limit stands beside it in normal text.
- Each part answers one question, adds one new fact and takes one thing from the first picture. It differs from its neighbour in arrangement and background. One shows the user's colour across the full width. In one, the quote, a number or a picture is the biggest thing.
- **What people must know beforehand**, such as thin months or a minimum, has its own heading and place, not a line among the questions.
- **A worked example** only if the customer cannot do the sum in their head: the most common case first, labelled "example", with figures that add up.
- **Four or six questions** a careful buyer asks, also the awkward one and whom it does not suit, all in one column or evenly in two, with every answer open. Questions and conditions follow from the user's facts. Each answer is a fact in the customer's plain words ("We are not certified organic"), plus what it means for them or what they can do. None ends on "no", "it depends" or "call me". Their main fear gets two to four sentences.
- **The end:** the object again, one reason, both buttons, what happens next, and every contact the user gave. In the footer stands what the country's law asks for, such as an imprint, if the user gave it. No bracket, "to be added" or note to the user stands anywhere on the page: what is missing goes in the report.
- Say each fact at most twice. The page is at most 3,700 pixels high on a phone.

## Look

- The user's own colour, at full strength, is the strongest colour at the top, in the middle and at the end. Buttons use it, or one accent that is also in the picture.
- The headline face is heavy and upright, like this trade's own signs, labels or tools, and also stands on the object in the picture. All other text is a plain upright face of at least 16 pixels, inside drawings too. No slanted script. Save the fonts beside the page; quickest is `npm pack @fontsource/<name>`: unpack it and copy the two or three `latin` woff2 files you use and the licence.
- On a computer the picture is as tall as the text beside it, or fills its half to the edge. No sign, clock or thing with words is cut by an edge, and no large area stays empty or dark. All parts share the same left and right edge.
- **The first picture earns the most work.** One subject fills it, so large that it runs over its frame or into the next part, with ten or more details that only this trade knows, such as the entries on each receipt or the soil and fine roots on a carrot, in flat areas of light and shade from one lamp or sun. No black outline around everything, no row of small symbols, no hills, clouds or houses as filler. People or hands only if the offer cannot be shown without them; otherwise their things stand for them: boots, a towel, a mug. A person is whole, from behind and busy: no face, no body that ends at the neck, no single outlined fingers.
- All drawings have one style. Everything stands on, hangs from or is held by something. Nothing touches or covers by accident. Never use the same drawing twice unchanged. What is not right is redrawn once or deleted.

## Facts

Tick off every name, number, date, condition, comparison and contact the user gave. Then find the source of every number, day, reason, offer, "free", "always" and promise on the page. What has none goes out, however likely it is. Private remarks stay off the page. Open questions go in the report.

## Make it

1. `start`, then write the whole page in one go: one HTML file with its styles and drawings inside, fonts beside it.
2. In one step, run `node "<folder>/page-check.mjs" <page> <temporary folder>` and open its pictures `phone.png`, `wide.png` and `drawings.png`. It measures overflow, contrast, sizes, links and repeats at four widths, so write no tests of your own for these. If it cannot run, take screenshots at 320, 390, 768 and 1440 pixels yourself.
3. Look as a customer who gives it ten seconds, then as an art director who wants a reason to reject it. Name the three things that cost the most, in the order of this guide. Repair them and every measured fault in one edit. Rebuild a weak picture or part instead of polishing it.
4. Check again, opening only the pictures that changed. Do one more round if a customer would still notice something. Then `save`, `finish` and report, as in step 4 of `SKILL.md`; this was the review.
