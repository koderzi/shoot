# Memos, reports, proposals and letters

What decides the result, most important first. It comes from 72 blind reviews of memos that asked for a decision; the last two parts hold for every text.

**Ask** who must be convinced (their job), what worries them and by when they must decide; then what the notes leave open and the plan depends on, such as who stands in, what would make you stop, and who judges the outcome.

**The prompt** has at most 400 words. What the text will promise and nobody has said yet, such as a stand-in, a limit or a date, is your proposal: name each one in the summary, so that "go" confirms it.

## If it asks someone to decide

1. **The request, whole, in the first 60 words:** yes or no to what, by which date and why then, for whom and only for whom, on what terms, and for how long, in words and dates: "a three-month trial, 1 February to 30 April"; and in one clause the strongest reason. It is exactly what the user wants, never smaller, later or for fewer people.
2. **The reader's worries next, in their order.** Each gets a heading that already is the answer, with the reader's own word: "Nobody is off on Monday". What the reader guards most does not get worse in your plan, not even on one day: change the plan, not the words. If that is impossible, say so right there, and why it is enough. A doubt the reader has spoken aloud is answered with a figure. If the worry is about cover, capacity or money, add one table: a column for each period, the first day included; at most four rows; whole numbers; what is there, not what is missing; and the load on each person, with today's in a row of its own. What the reader would have to work out from a sentence belongs in this table.
3. **What it costs,** in the first third of the text: in money, or in hours and people, not only as a share ("96 hours a week, the work of 2.4 people"), and whether more people or money are needed.
4. **The main risk, in at most five full sentences:** what could go wrong; what happened last time, with dates and figures, and plainly, if your plan makes that situation normal; whether an ordinary bad day, with one more person ill or on holiday, would be as bad or worse this time; and "This time we will …", a concrete change in how the work is done that is strong enough for exactly that day and mends exactly what failed last time, not something beside it. A limit for stopping is not such a change.
5. **Backups that work:** "If X is missing, Y does Z the same day", and by when Y is trained. Try it with one person away, then two, and say the result. Two or three short sentences, no rule with exceptions.
6. **When to stop:** one measure for the reader's main worry, counted before the start, with a number, a period and what happens then. It would have caught last time's failure. Reports come at least as often as that period.
7. **The reasons,** starting with the fact that ties the problem most directly to the request.
8. **The end:** who decides afterwards, when and on what figures. Then the request and its date once more, short, so that it stands out.

## Facts

- Calculate every figure from the user's own data with a script. For each bad result, check the obvious other cause, such as volume or season, against its normal level.
- Keep the figures the user gave; if yours differ, say so in the chat. An average is called an average. "At most", "always" and "never" stand only where the script checked every single case.
- One search step, with at most two searches at once: the strongest outside example, and the strongest case against. Open the source of what you use, put its link beside it, and use at most one. Beside a claim stands what in its source most weakens it.
- Tick off every line of the user's notes: used, or left out on purpose. What the problem has already cost is used. Private remarks stay out.
- No blank and no note to the writer between the first and the last sentence; only the sender's name and the date may stay open. Turn an unknown into a true sentence that says exactly what is missing ("We have no record of who was away") or a dated action ("I will count these in January"). The reader has never seen your files, so do not mention them. Questions for the user go in the chat.
- State each weakness of the evidence once, in one clause, and end on what will be done about it. The text never argues against its own request.

## Writing and checking

- At most 200 words for each minute this reader will give, tables included: about 400 words, one page, for a busy manager. The answer comes first. Headings are messages, not labels.
- One fact in each sentence, one pair of figures at most. Full sentences, not clipped notes. Say each thing once, and nothing that only describes the table or the text.
- A file the reader opens with a double click: usually Word. Quickest is to write Markdown and run `pandoc text.md -o text.docx`; otherwise use a small script.
- Then one check: put all dates and figures in order and see that no two disagree; count the words; read it as the person who would rather say no, and answer what they would object to. Repair everything in one edit and look at the finished page once as a picture. Then `save`, `finish` and report, as in step 4 of `SKILL.md`; this was the review.
