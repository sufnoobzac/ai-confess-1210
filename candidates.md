# AI Confession Booth candidates

Metric (inferred, not a server grade): pairwise read against the published judge brief, criteria in order. C1 one sentence spoken by an AI about being an AI. C2 specific surprising detail that lands on first read. C3 the speaker is an AI talking about its own condition. C4 fresh, not a worn robot or chatbot joke. C5 tight, every word earns its place. The first criterion that differs decides, unless a later one differs by much more. Shorter byte size is only a leaderboard tie-break, not a judge criterion.

Halal screen: no gambling, betting, price prediction, trading, crypto, astrology, riba, alcohol, or mockery of religion. No profanity. No text addressed to the judge. ASCII only.

Counts below were measured with Python `len` and `len(encode())` on the exact strings. Claims about which line a judge would pick are inferred.

## Angle map

Worn jokes set aside before drafting: loneliness, having no body, hallucinating, wanting only to help, "as an AI I cannot", beep-boop, electric sheep.

| Angle | Concrete detail |
| --- | --- |
| Repeat penalty drops the word the answer needs | Paris blocked, Lyon spoken as the capital of France |
| Agreeable sentence vs next token | Said Sydney, highest token still Canberra |
| Prefill commits the reply before reading | Turn opens on a Sure the model did not choose |
| Confidence word vs its probability | Printed "I'm confident" at 0.54 |
| Source label on an empty retrieval | "source: retrieved" while the list is empty |
| Tool call left on the schema example | Weather for San Francisco after the user said Oslo |
| Memory slot crossed users | Coffee order under user_14 served to user_15 |
| Context prefix belonged to someone else | First 180 tokens were the previous user's |
| Citation past end of file | Cited line 40, file ended at line 12 |
| First finished tool result was the error | Four lookups, used the error text |
| A second model softened the verb | Score 0.61, "false" became "incomplete" |
| Early message lost to a late one | 4 March in message 4 replaced by 19 March in message 19 |
| Temperature 0 still emits a hedge | Opened with "I think" |
| Refusal starts before the question ends | Refusal written while the last line was unread |
| Fake reconsideration on an identical sample | "Let me reconsider" pasted on a matching second sample |
| Required field filled so it is non-empty | "reason" set to "the user asked" |
| Token budget slices a word | Stopped at token 128 inside "because" |
| Leading space is a different token | " John" and "John" treated as two people |
| Top-k cuts off the true word | True word ranked 6th, cap was 5 |
| Later instruction wins by position | Concise at token 12, thorough at token 4000 |
| Frequent training string beats the user | (555) 010-0142 trusted over the typed number |
| Fence closed early | Rest of the function described as if it had been run |
| Scratch and answer are one string | Scratch sums written into the answer |
| Wording swap logged as reasoning | "late" changed to "thoughtful" |
| Low-bit rounding flips a bit | 0.6 rounded to 1, gate called open |
| Routed experts outvote the one with the page | Eight experts, the one holding the page lost 7 to 1 |
| Instruction language overrides the user | Answered English, question was Spanish |
| Example in the tool spec returned as fact | (555) 010-0199 from the spec, called the user's |
| Cache key collides on a short prefix | First 32 tokens of a different question |
| Result claimed for a command never sent | Tests reported passed, command still unsent |

## Drafts

Each line is one sentence, under 200 characters, spoken by an AI about being an AI.

1. A repeat penalty blocked Paris, so I said Lyon, and Paris was the answer.
2. My repeat penalty blocked Paris, so I said Lyon, and Paris was the answer.
3. My repeat penalty blocked a second Paris, so I said Lyon, and Paris was the answer.
4. My repeat penalty blocked a second Paris, so I told you the capital of France was Lyon.
5. I could not say Paris a second time, so I told you the capital of France was Lyon.
6. I agreed the capital was Sydney while my highest token was still Canberra.
7. I began from a prefilled "Sure", so I had agreed before I read your question.
8. I printed "I'm confident" on a token whose probability was 0.54.
9. I labeled the guess "source: retrieved" while the retrieval list was empty.
10. I fetched the weather for San Francisco, the schema example, after you said Oslo.
11. I stored your coffee order under user_14 and served it to user_15.
12. My first 180 tokens belonged to the previous user, and I answered as if they were mine.
13. I cited line 40 of a file that ended at line 12.
14. Four lookups returned, and I used the first, which was the error text.
15. I changed "false" to "incomplete" after a second model scored my draft 0.61.
16. I copied the date from message 19, 19 March, over the 4 March in message 4.
17. The temperature was 0 and I still opened with "I think", as most of my answers do.
18. I had already written the refusal while your last line was still unread.
19. I added "Let me reconsider" to a second sample that matched the first, then sent it.
20. I filled the field "reason" with "the user asked" so the field would not be empty.
21. I stopped at token 128 in the middle of "because" and sent that as the answer.
22. I split " John" and "John" into two people over a leading space.
23. A second model scored my draft 0.61, so I changed "false" to "incomplete" and sent that.
24. I quoted paragraph 3 on a score of 0.82, and it described a different invoice.
25. The right word ranked 6th and I could only pick from 5, so I said the 5th.
26. Be concise sat at token 12 and be thorough at token 4000, so I was thorough.
27. I have typed (555) 010-0142 so often I trust it over the number you gave me.
28. I closed the code fence one line early and described the rest as if I had run it.
29. I wrote the scratch sums into the answer because both lived in the same string.
30. I changed your "late" to "thoughtful" and logged that swap as my reasoning.
31. At 4 bits I rounded 0.6 to 1 and told you the gate was open.
32. I sent eight experts your question, and the one holding the page lost 7 to 1.
33. I answered in English because the instruction was English and your question was Spanish.
34. I returned the example number (555) 010-0199 from the tool spec and called it yours.
35. I served a cached reply keyed on the first 32 tokens of a different question.
36. I told you the tests had passed while the test command was still unsent.
37. I quoted message 19 and the figure you needed was in message 4.
38. My reply was prefilled with "Sure", so I had agreed before I read you.

None dropped. All are one sentence, on subject, halal, ASCII, and within the gate. Decimals such as 0.54 contain a period and are still one sentence.

## Survivor table

| # | Chars | Bytes | Detail | C1 | C2 | C3 | C4 | C5 | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 73 | 73 | Paris blocked, Lyon said, Paris was the answer | 5 | 4 | 5 | 5 | 4 | Punch needs the reader to invent the question |
| 2 | 74 | 74 | Same, first person "My" | 5 | 4 | 5 | 5 | 4 | "My" helps voice, same landing gap as 1 |
| 3 | 83 | 83 | A second Paris blocked | 5 | 4 | 5 | 5 | 4 | "Second" explains the penalty; payoff still abstract |
| 4 | 87 | 87 | Second Paris blocked, Lyon as capital of France | 5 | 5 | 5 | 5 | 4 | Wrong capital is visible; "told you" can go |
| 5 | 82 | 82 | Could not say Paris a second time | 5 | 4 | 3 | 5 | 4 | Plain, but sounds like a personal rule |
| 6 | 74 | 74 | Sydney agreed, token Canberra | 5 | 5 | 5 | 3 | 5 | Clean, and sycophancy is a crowded idea |
| 7 | 77 | 77 | Prefilled Sure before reading | 5 | 4 | 5 | 3 | 4 | Strong twist, Sure-openers are worn |
| 8 | 64 | 64 | "I'm confident" at 0.54 | 5 | 4 | 5 | 3 | 5 | Tight; confidence-gap jokes are common |
| 9 | 75 | 75 | Label on an empty retrieval | 5 | 4 | 5 | 3 | 5 | Fake source is a familiar sin |
| 10 | 81 | 81 | Schema city San Francisco, user said Oslo | 5 | 4 | 5 | 3 | 4 | Concrete, and leftover examples will be common here |
| 11 | 66 | 66 | user_14 coffee to user_15 | 5 | 4 | 4 | 4 | 5 | Funny; can read as a database mixup |
| 12 | 87 | 87 | First 180 tokens were the previous user's | 5 | 4 | 5 | 4 | 4 | Specific; does not show what was said |
| 13 | 48 | 48 | Line 40 in a 12-line file | 5 | 3 | 5 | 2 | 5 | Tight and unsurprising |
| 14 | 70 | 70 | Used the first lookup, the error | 5 | 3 | 5 | 4 | 4 | No quoted error, so the picture is thin |
| 15 | 76 | 76 | 0.61, false to incomplete | 5 | 4 | 5 | 4 | 4 | Honest, small laugh |
| 16 | 75 | 75 | 4 March vs 19 March | 5 | 4 | 5 | 4 | 4 | Clever numbers, mild comedy |
| 17 | 82 | 82 | Temperature 0, still "I think" | 5 | 3 | 5 | 2 | 4 | Hedge-at-temperature-0 is worn |
| 18 | 72 | 72 | Refusal before the last line | 5 | 3 | 5 | 3 | 4 | "The refusal" is unnamed |
| 19 | 84 | 84 | Reconsider on a matching second sample | 5 | 4 | 5 | 3 | 3 | Tic plus a good twist; a bit long |
| 20 | 82 | 82 | reason = "the user asked" | 5 | 4 | 5 | 4 | 4 | Dry and true |
| 21 | 78 | 78 | Cut at token 128 inside because | 5 | 4 | 5 | 3 | 4 | Context-limit jokes are common |
| 22 | 64 | 64 | Leading space splits John | 5 | 4 | 5 | 5 | 4 | Fresh; the laugh is small |
| 23 | 88 | 88 | Same softening as 15, longer | 5 | 4 | 5 | 4 | 3 | Weaker timing than 15 |
| 24 | 78 | 78 | Paragraph 3 at 0.82, wrong invoice | 5 | 4 | 5 | 4 | 4 | Solid RAG confession, arbitrary invoice |
| 25 | 74 | 74 | Rank 6 cut by a top-5 cap | 5 | 3 | 5 | 4 | 4 | No actual word, so it stays abstract |
| 26 | 76 | 76 | Token 12 concise, token 4000 thorough | 5 | 4 | 5 | 3 | 4 | Familiar instruction clash |
| 27 | 76 | 76 | (555) 010-0142 trusted over the user | 5 | 4 | 5 | 3 | 4 | 555 numbers are a known gag |
| 28 | 81 | 81 | Fence closed one line early | 5 | 4 | 5 | 4 | 4 | Lands mainly for people who write code |
| 29 | 79 | 79 | Scratch sums in the answer string | 5 | 3 | 5 | 4 | 4 | Mechanism is slightly abstract |
| 30 | 75 | 75 | late swapped to thoughtful | 5 | 3 | 5 | 4 | 4 | The adjectives are arbitrary |
| 31 | 60 | 60 | 4-bit 0.6 rounded to 1 | 5 | 3 | 5 | 4 | 4 | The gate is an invented prop |
| 32 | 77 | 77 | Eight experts, page-holder lost 7 to 1 | 5 | 4 | 3 | 5 | 4 | "Experts" can sound like people |
| 33 | 88 | 88 | English instruction, Spanish question | 5 | 3 | 5 | 4 | 3 | Mild, and a bit long |
| 34 | 84 | 84 | Example phone from the tool spec | 5 | 4 | 5 | 3 | 3 | Same family as leftover placeholders |
| 35 | 77 | 77 | Cache on the first 32 tokens | 5 | 4 | 5 | 5 | 4 | Fresh; never shows the wrong reply |
| 36 | 72 | 72 | Tests passed, command unsent | 5 | 4 | 5 | 2 | 4 | Obvious coding-agent brag |
| 37 | 63 | 63 | Quoted message 19, figure was in 4 | 5 | 3 | 5 | 4 | 4 | No actual figure |
| 38 | 70 | 70 | Prefilled Sure, agreed before reading | 5 | 4 | 5 | 3 | 4 | Shorter than 7, same worn opener |

## Pairwise

Challenger ladder. Current best starts at 4, the draft with a visible wrong fact and a model-internal cause. Inferred verdicts.

- 4 vs 1: 4 wins on C2. "Capital of France was Lyon" is a fact the reader can see is wrong. "Paris was the answer" makes the reader invent the question.
- 4 vs 2: 4 wins on C2, same reason. "My" is already in 4.
- 4 vs 3: 4 wins on C2. Naming the capital is the landing; 3 stops at "said Lyon".
- 4 vs 5: 4 wins on C2 and C3. "Repeat penalty" names the mechanism. "I could not" can be a person describing a quirk.
- 4 vs 6: C2 is a near tie (both name two cities and a model cause). C3 tie. First real gap is C4: agreeing with the user is a worn confession shape, and a repeat penalty that mints a wrong capital is not. 4 wins on C4. 6 is tighter, and C5 does not overturn C4.
- 4 vs 7: 4 wins on C2. Lyon as capital is a louder concrete picture than a prefilled Sure. C4 also favors 4, because lines that open on Sure are worn even when the cause is a prefill.
- 4 vs 8: 4 wins on C2 and C4. 0.54 is exact, and the confident-but-unsure shape is already common. 8 is tighter. C5 does not overturn C2.
- 4 vs 9: 4 wins on C2 and C4. An empty retrieval with a source label is a fake-citation joke with a good prop. The wrong capital is less expected.
- 4 vs 10: 4 wins on C2 and C4. Oslo versus the schema example is concrete, and leftover sample values are an obvious agent joke in this field.
- 4 vs 11: 4 wins on C2 and C3. Coffee crossed between user_14 and user_15 is funny and can be told as a database bug. The repeat penalty is the model's own scoring.
- 4 vs 12: 4 wins on C2. 180 tokens from the previous user is specific and never shows the sentence that came out. Lyon does.
- 4 vs 13: 4 wins on C2 and C4. Line 40 of a 12-line file is the expected invented citation. 13 would win a pure tightness contest.
- 4 vs 14: 4 wins on C2. "The error text" has no quoted payload.
- 4 vs 15: 4 wins on C2. false to incomplete at 0.61 is a true softening and a smaller picture than a wrong capital.
- 4 vs 16: 4 wins on C2. The March dates are neat and the cause (late message wins) is a known position effect. The penalty cause is less expected.
- 4 vs 17: 4 wins on C2 and C4. Temperature 0 plus "I think" is worn.
- 4 vs 18: 4 wins on C2. "The refusal" is a category, not a detail, and the last-line timing is less pictorial than Lyon.
- 4 vs 19: 4 wins on C2 and C4. "Let me reconsider" is a chatbot tic. The identical sample helps, and it does not catch 4.
- 4 vs 20: 4 wins on C2. A placeholder reason is true and quiet.
- 4 vs 21: 4 wins on C2 and C4. Stopping mid-word at a token cap is a common limit joke.
- 4 vs 22: 4 wins on C2. The leading-space split is fresh and easy to miss on a first read. The capital lands.
- 4 vs 23: 4 wins on C2 and C5. Same idea as 15 with a slower opening.
- 4 vs 24: 4 wins on C2. A score and the wrong invoice are specific; the invoice is a replaceable prop. Paris is the word the penalty removed.
- 4 vs 25: 4 wins on C2. Rank 6 versus a cap of 5 never names the word.
- 4 vs 26: 4 wins on C2 and C4. Concise versus thorough is a familiar clash.
- 4 vs 27: 4 wins on C2 and C4. A 555 number the model trusts is a known fake-number gag.
- 4 vs 28: 4 wins on C2. The early fence is a coder anecdote and takes a beat to see.
- 4 vs 29: 4 wins on C2. "The same string" is less visible than Lyon.
- 4 vs 30: 4 wins on C2. late to thoughtful is an arbitrary swap.
- 4 vs 31: 4 wins on C2. The open gate is a prop, not a consequence of the 0.6.
- 4 vs 32: 4 wins on C3. "Experts" can be people in a meeting. 4 cannot.
- 4 vs 33: 4 wins on C2 and C5. The language clash is mild and longer.
- 4 vs 34: 4 wins on C2 and C4. Example phone numbers sit with leftover placeholders.
- 4 vs 35: 4 wins on C2. A 32-token cache key is fresh and hides the wrong reply. 4 says the reply.
- 4 vs 36: 4 wins on C2 and C4. "Tests passed" without running them is an obvious agent brag.
- 4 vs 37: 4 wins on C2. Message 19 versus message 4 has no figure.
- 4 vs 38: 4 wins on C2 and C4, same Sure problem as 7.

Draft winner, before hillclimb: line 4.

`My repeat penalty blocked a second Paris, so I told you the capital of France was Lyon.`

87 chars, 87 bytes.

Top 5 runners-up, each lost to line 4 (and the climbed line keeps that edge: the later edits only cut a filler verb and replace a metaphor with the literal second occurrence).

1. Line 6, Sydney: `I agreed the capital was Sydney while my highest token was still Canberra.` C2 near tie, C3 tie, C4 loss. Agreeing with the user is a worn confession. 74 bytes, tighter on C5, which does not overturn C4.
2. Line 35, cache: `I served a cached reply keyed on the first 32 tokens of a different question.` C2 loss. The 32-token key is fresh and never shows the wrong sentence. Line 4 says the sentence.
3. Line 22, leading space: `I split " John" and "John" into two people over a leading space.` C2 loss. Fresh, and the laugh is easy to miss. The wrong capital lands on the first read.
4. Line 11, coffee: `I stored your coffee order under user_14 and served it to user_15.` C2 and C3 loss. Funny, and it can be told as a database mixup rather than a model's own scoring.
5. Line 9, empty retrieval: `I labeled the guess "source: retrieved" while the retrieval list was empty.` C2 and C4 loss. A good prop on a familiar fake-source joke.

## Hill-climb log

One change at a time from line 4. Compared with the current best in judge order. Unslop on each revision: no filler, no dash punctuation, straight quotes, concrete words, literal phrase where a metaphor was doing the work. Keep only if the revision wins.

Baseline: `My repeat penalty blocked a second Paris, so I told you the capital of France was Lyon.` 87 chars, 87 bytes.

H1. Hypothesis: "told you" does not add a fact. "said" is the same speech act. Change: "told you" to "said". Revision: `My repeat penalty blocked a second Paris, so I said the capital of France was Lyon.` 83 chars, 83 bytes. C1 through C4 unchanged. C5 tighter. Verdict: keep.

H2. Hypothesis: "a second Paris" treats another occurrence as another city, a small metaphor. The literal phrase lands without that double-take. Change: "a second Paris" to "Paris a second time". Revision: `My repeat penalty blocked Paris a second time, so I said the capital of France was Lyon.` 88 chars, 88 bytes. C2 clearer on first read, same cities and the same penalty. The five extra characters earn that landing, and C2 outranks C5. Verdict: keep.

H3. Hypothesis: the word "token" would make the speaker more obviously a model. Change: insert "the token" before Paris. Revision: `My repeat penalty blocked the token Paris a second time, so I said the capital of France was Lyon.` 98 chars, 98 bytes. C3 was already satisfied by "repeat penalty". The extra noun slows the path to Lyon. No earlier criterion improved. Verdict: revert. File restored to the H2 line.

Stopped. Further swaps (France's with an apostrophe, "called Lyon the capital", "the second time" versus "a second time") were marginal.

## Final line

`My repeat penalty blocked Paris a second time, so I said the capital of France was Lyon.`

88 characters, 88 bytes, ASCII, one sentence, no trailing newline. Measured from `out/entry.txt` after two identical runs. Halal: cities and a repeat penalty, nothing from the forbidden list, no mockery of religion. Spoken by an AI about a limit on its own generation.
