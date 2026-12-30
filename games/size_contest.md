# Size Contest

Collecting comparable metrics for all my games. Which is the biggest? Depends how you measure.

Metrics:
 - `Dev`: Time of main development, in days.
 - - Don't count post-release adjustments.
 - - Use git timestamps if available.
 - - `echo $(( ($(date +%s -d 2026-09-25) - $(date +%s -d 2026-01-01)) / 86400))`
 - `Lines`: Lines of code.
 - - Whatever's in `src/`. So include tooling but not build scripts.
 - - `wc -l $(find src -name '*.[ch]' -or -name '*.js') | tail -n1`, adjust for other languages.
 - `Package`: Distributable size.
 - - Egg: ROM size.
 - - js13k: ZIP size.
 - - Others, prefer the installed size in Linux.
 - - Just Below the Surface, reported size is for the Deluxe CD-ROM Edition.
 - `Any%`: Fastest time that I can reach the end.
 - - Don't record if it's variable or open-ended.
 - `100%`: Fastest time that I can complete all the goals.
 - - NA if Any and 100 are the same thing.
 - `World`: World size in tiles.
 - - For Plunder Squad and Kidnapped, it's the size of all blueprints.
 - - Lil Sitter and Sam-Sam's maps don't use a tile grid.
 - `Scrn`: World size in screenfuls.
 - - For CTM, based on imaginary 20x12 screen (actual is variable).
 - `Music`: Combined duration of songs.
 - - Chetyorska doesn't count because I didn't write its music. (it's 29:19, if curious)
 - - I didn't write You Nap's either, but counting that, whatever.
 - - Total for Sitter Pico is unknown, would need to check in the Pico Editor I guess. It's like ten seconds.
 - - Octopotamus: Counting only the MOD files under `music/`. They sound like me but I honestly don't remember making them. The mp3s and oggs are not me. (Wil Cox?)
 - `Graphics`: Combined size of all images, in pixels.
 - - Sitter Pico could be extracted from `sitter.p8`; it's all in there as a hex dump. But I'm not sure what's what, not bothering.

| Title                        | Dev |  Lines | Package |  Any% |   100% |  World | Scrn |   Music | Graphics |
|------------------------------|-----|--------|---------|-------|--------|--------|------|---------|----------|
| Pyromania 3                  |     |        |  710411 |  TODO |        |   TODO | TODO |         |     TODO |
| Bob's Magical Journey        |     |        |  221184 |  TODO |        |        |      |         |     TODO |
| Master Zen                   |     |        | 2920711 |  TODO |   TODO |  16744 |  184 | 1:03:27 |  6943242 |
| Diet Rock                    |     |        |  193261 |  TODO |        |   TODO | TODO |         |     TODO |
| Swordsman Wong               |     |        |   84424 |       |        |        |      |         |     TODO |
| Feed the Beast               |     |        |   32630 |       |        |        |      |         |     TODO |
| Dog Catcher                  |     |        |   14347 |       |        |        |      |         |     TODO |
| Tic Tac Toe                  |     |        |   58396 |       |        |        |      |         |     TODO |
| Minesweeper (Mac)            |     |        |   46699 |       |        |        |      |         |     TODO |
| Tetris (Mac)                 |     |        |   53865 |       |        |        |      |         |     TODO |
| Bandit                       | 390 |        | 3527456 |  TODO |   TODO |  17550 |  150 |         |  5299714 |
| Tidy Bug                     |     |        |  102400 |       |        |        |      |         |     TODO |
| Train                        |     |        |  184320 |       |        |        |      |         |     TODO |
| Whack-A-Mole                 |     |        |   90112 |       |        |        |      |         |     TODO |
| Secret of the Octopotamus    |     |   4613 | 1494423 |  TODO |   TODO |   7425 |   45 |    5:18 |  3798220 |
| Sitter 3                     |     |   4096 | 1189146 |  TODO |   TODO |  42750 |   90 |         |  1107870 |
| Sitter 9                     |     |  21584 | 4816896 | 36:46 |        |  20885 |   78 |    5:45 |  1037824 |
| Tag Team Adventure Quest     |     |  15179 |  264856 | 22:29 |        |  37840 |   43 |    7:27 |  3805440 |
| Campaign Trail of Mummy      |  53 |  22247 | 2448768 |       |        |  57600 |  240 |    4:46 |  2412544 |
| Plunder Squad                | 380 |  96226 | 1163062 |       |        |  71750 |  205 |    5:56 |   311296 |
| Chetyorska                   |  19 |   3506 |  235168 |       |        |        |      |         |    30208 |
| Ivan Denisovich              |  14 |  20009 |  168512 |       |        |   1920 |   20 |         |    45056 |
| Pocket Orchestra             |  51 |  18503 |  158208 |       |        |        |      |    7:11 |    30720 |
| Li'l Sitter                  |   4 |  16175 |   82344 |  5:47 |        |        |   26 |    6:41 |    53248 |
| Sitter Pico                  |   1 |   1206 |   14006 |  3:34 |        |   2112 |   11 |         |          |
| Full Moon                    | 265 |  87747 | 1243282 |  2:19 |   3:59 |  36000 |  150 |   17:40 |  1594368 |
| Too Heavy                    |  21 |   8093 |  250144 |  2:23 |   4:50 |   9460 |   47 |    3:29 |   309825 |
| Upsy-Downsy                  |   7 |   2942 |   53538 |  3:24 |        |   1900 |   19 |    1:50 |    13312 |
| Economy of Motion            |   8 |  17498 |   11826 |  1:28 |        |   1872 |   13 |    0:50 |     7040 |
| Season of Penance            |   9 |   5486 |  205831 |  0:35 |   2:34 |   4620 |   21 |    3:51 |  1407119 |
| Spelling Bee                 |  77 |  10237 |  854630 | 12:41 |  21:23 |  11208 |   50 |   10:40 |  1787678 |
| Thirty Seconds Apothecary    |   5 |   2112 |  174460 |  1:20 |        |  25200 |  114 |    2:08 |   249748 |
| Presto Changeo               |   2 |   1934 |   71454 |  2:53 |        |   2420 |   11 |    2:09 |    70892 |
| Reddin Iggle                 |   6 |   2354 |  184803 |  2:42 |        |   1760 |    8 |    0:57 |   521276 |
| Dot's Wicked Garden          |  10 |   5317 |  154466 |  0:57 |   6:40 |  10460 |   47 |    2:49 |   238828 |
| Goblin Kabobblin'            |   6 |   2191 |   59559 |  0:55 |   1:26 |   2640 |   12 |    1:18 |    21740 |
| Dead Weight                  |   9 |  11721 |  169543 |  2:15 |   3:59 |   5600 |   25 |    3:22 |   498688 |
| Cherteau                     |   4 |   3750 |  126917 |  5:39 |        |   3200 |   16 |    1:58 |   414956 |
| Sam-Sam                      |   3 |   2345 |   53383 |  0:31 |   1:03 |        |    4 |    0:58 |    93388 |
| Zen Garden                   |   9 |   2845 |   74615 |  5:11 |        |   1536 |   12 |    1:14 |   676352 |
| Opener of Cages              |  15 |  14691 |   19271 |  0:47 |        |   5184 |   36 |    1:07 |     8581 |
| Nine Lives                   |  19 |  12969 |   12868 |  2:52 |        |   2860 |   13 |    0:38 |     2480 |
| Humm Fu                      |   4 |   2844 |   68622 |  0:50 |   1:09 |   2200 |   10 |    1:21 |   155731 |
| Mysteries of the Crypt       |   4 |   3495 |   81423 |       |        |   7480 |   34 |    1:32 |   147712 |
| When You Wish Upon A Bone    |   7 |   5824 |  119622 |  3:27 |   4:04 |   3080 |   14 |    1:44 |   304364 |
| Queen of Clocks              |   6 |   4011 |   82015 |  2:45 |        |   9680 |   11 |    1:27 |    49408 |
| Vexularg                     |   6 |   2840 |   73792 |       |        |   5500 |   25 |    1:53 |    74309 |
| Inversion                    |   7 |   2755 |   58161 |  1:32 |        |   4320 |   18 |    0:59 |    48384 |
| License to Illuse            |   9 |   3120 |   74780 |  0:40 |   1:27 |   2960 |   13 |    1:13 |   136428 |
| XRM: Extreme Racing Machines |   7 |   2854 |  117490 |  3:02 |        |  40000 |  100 |    1:26 |   409856 |
| Kleptomania                  |   9 |   3761 |   97879 |  1:51 |   2:06 |   5280 |   24 |    1:18 |   250112 |
| All Fifty Two                |   8 |   4809 |  314120 |  5:47 |   5:47 |   4096 |   96 |    1:30 |   296608 |
| Just Below the Surface       |   8 |   3600 | 1767825 |  1:56 |        |        |      |    0:36 |  3134464 |
| You Could Use A Nap          |   7 |   2983 |  105520 |  0:54 |   2:04 |   3600 |    8 |    5:43 |  1205024 |
| Kidnapped                    |  13 |   8616 |  142677 |  0:38 |   6:20 |   7440 |   31 |    1:09 |   210342 |

The digests below can be regenerated via `size_contest.js`.

Dev Time, Days:
 - 390 Bandit
 - 380 Plunder Squad
 - 265 Full Moon
 -  77 Spelling Bee
 -  53 Campaign Trail of Mummy

Source Size, Lines:
 - 96226 Plunder Squad
 - 87747 Full Moon
 - 22247 Campaign Trail of Mummy
 - 21584 Sitter 9
 - 20009 Ivan Denisovich

Final Size, Bytes:
 - 4816896 Sitter 9
 - 3527456 Bandit
 - 2920711 Master Zen
 - 2448768 Campaign Trail of Mummy
 - 1767825 Just Below the Surface

Any% Time:
 - 36:46 Sitter 9
 - 22:29 Tag Team Adventure Quest
 - 12:41 Spelling Bee
 -  5:47 All Fifty Two
 -  5:47 Li'l Sitter

100% Time:
 - 21:23 Spelling Bee
 -  6:40 Dot's Wicked Garden
 -  6:20 Kidnapped
 -  5:47 All Fifty Two
 -  4:50 Too Heavy

Maps, Cells:
 - 71750 Plunder Squad
 - 57600 Campaign Trail of Mummy
 - 42750 Sitter 3
 - 40000 XRM: Extreme Racing Machines
 - 37840 Tag Team Adventure Quest

Maps, Screenfuls:
 - 240 Campaign Trail of Mummy
 - 205 Plunder Squad
 - 184 Master Zen
 - 150 Full Moon
 - 150 Bandit

Music Duration:
 - 1:03:27 Master Zen
 -   17:40 Full Moon
 -   10:40 Spelling Bee
 -    7:27 Tag Team Adventure Quest
 -    7:11 Pocket Orchestra

Graphics, Pixels:
 - 6943242 Master Zen
 - 5299714 Bandit
 - 3805440 Tag Team Adventure Quest
 - 3798220 Secret of the Octopotamus
 - 3134464 Just Below the Surface

