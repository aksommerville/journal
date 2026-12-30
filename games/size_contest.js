/* size_contest.js
 * Read from size_contest.md and dump the winners from each criterion.
 */
 
const fs = require("fs");

const games = []; // {title,devtime,linec,pkgsize,anytime,fulltime,area,screenc,music,graphics}

/* Gather data.
 */

function scalar(src) {
  if (!src) return 0;
  if (src === "TODO") return 0;
  return +src;
}
function time(src) {
  if (!src) return 0;
  if (src === "TODO") return 0;
  const match = src.match(/^((\d+):)?(\d+):(\d{2})$/);
  if (!match) throw new Error(`Malformed time: ${JSON.stringify(src)}`);
  const hour = +match[2] || 0;
  const min = +match[3];
  const sec = +match[4];
  return hour * 3600 + min * 60 + sec;
}

const src = fs.readFileSync("size_contest.md");
for (let srcp=0, lineno=1; srcp<src.length; lineno++) {
  let nlp = src.indexOf(0x0a, srcp);
  if (nlp < 0) nlp = src.length;
  const line = src.toString("utf8", srcp, nlp).trim();
  srcp = nlp + 1;
  const words = line.split("|").map(v => v.trim());
  if (words.length !== 12) continue;
  if (words[0] || words[11]) continue; // Table begins and ends with a pipe; first and last must be empty.
  if (words[1] === "Title") continue; // Skip the header line.
  if (words[1].startsWith("-")) continue; // Skip the divider line.
  try {
    const game = {
      title: words[1],
      devtime: scalar(words[2]),
      linec: scalar(words[3]),
      pkgsize: scalar(words[4]),
      anytime: time(words[5]),
      fulltime: time(words[6]),
      area: scalar(words[7]),
      screenc: scalar(words[8]),
      music: time(words[9]),
      graphics: scalar(words[10]),
    };
    games.push(game);
    //console.log(`size_contest.md:${lineno}: ${JSON.stringify(game)}`);
  } catch (e) {
    e.message = `size_contest.md:${lineno}: ${e.message}`;
    throw e;
  }
}

/* Generic reporting.
 */
 
function repr_time(src) {
  let sec = Math.floor(src);
  let min = Math.floor(sec / 60);
  sec %= 60;
  let hour = Math.floor(min / 60);
  min %= 60;
  if (hour > 0) return `${hour}:${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  return `${min}:${sec.toString().padStart(2, '0')}`;
}

// (k) is a field in (games[]). (order) is "hi" or "lo", which side of the list do we want.
function dumpList(flt, cmp, repr, limit, label) {
  const top = [];
  for (const game of games) {
    if (!flt(game)) continue;
    let lo=0, hi=top.length;
    while (lo < hi) {
      const ck = (lo + hi) >> 1;
      const q = top[ck];
      const ord = cmp(game, q);
           if (ord < 0) hi = ck;
      else if (ord > 0) lo = ck + 1;
      else { lo = ck; break; }
    }
    top.splice(lo, 0, game);
  }
  if (top.length > limit) top.splice(limit, top.length - limit);
  const labels = top.map(repr);
  let lbllen = 0;
  for (const lbl of labels) {
    if (lbl.length > lbllen) lbllen = lbl.length;
  }
  for (let i=labels.length; i-->0; ) {
    labels[i] = labels[i].padStart(lbllen);
  }
  console.log(`${label}:`);
  for (let i=0; i<top.length; i++) {
    console.log(` - ${labels[i]} ${top[i].title}`);
  }
  console.log("");
}

/* Decide which things are interesting...
 */
 
dumpList(g => g.devtime, (a, b) => b.devtime - a.devtime, g => g.devtime.toString(), 5, "Dev Time, Days");
dumpList(g => g.linec, (a, b) => b.linec - a.linec, g => g.linec.toString(), 5, "Source Size, Lines");
dumpList(g => g.pkgsize, (a, b) => b.pkgsize - a.pkgsize, g => g.pkgsize.toString(), 5, "Final Size, Bytes");
dumpList(g => g.anytime, (a, b) => b.anytime - a.anytime, g => repr_time(g.anytime), 5, "Any% Time");
dumpList(g => g.fulltime, (a, b) => b.fulltime - a.fulltime, g => repr_time(g.fulltime), 5, "100% Time");
dumpList(g => g.area, (a, b) => b.area - a.area, g => g.area.toString(), 5, "Maps, Cells");
dumpList(g => g.screenc, (a, b) => b.screenc - a.screenc, g => g.screenc.toString(), 5, "Maps, Screenfuls");
dumpList(g => g.music, (a, b) => b.music - a.music, g => repr_time(g.music), 5, "Music Duration");
dumpList(g => g.graphics, (a, b) => b.graphics - a.graphics, g => g.graphics.toString(), 5, "Graphics, Pixels");
