// Small syntax highlighter for the Vue, TypeScript and HTML snippets in the games.
// It returns data rather than HTML, so each game renders the pieces its own way:
//   codeHighlight(src)        -> [[type, text], ...]   ('' means plain text)
//   codeHighlight.lines(arr)  -> the same, one list per line
//   codeHighlight.isCode(arr) -> true if every string looks like code, not prose
// Joining the text of every piece always gives back the original source.
// It never checks whether a name is real, so colours can't give away an answer.
(() => {
  const KEYWORDS = new Set(
    (
      "as async await break case catch class const continue default delete do else export extends " +
      "finally for from function get if implements import in instanceof interface let new of return " +
      "set static switch throw try type typeof var void while yield"
    ).split(" "),
  );
  const CONSTANTS = new Set("true false null undefined NaN Infinity this".split(" "));
  const TYPES = new Set("string number boolean any unknown never object".split(" "));
  const VOID = new Set("area br col hr img input link meta script source style wbr".split(" "));

  // Vue attribute names: v-x, :x, @x, #x, with arguments and modifiers. Made-up forms such as
  // :{x} count too, so a wrong option looks the same as the right one
  const DIRECTIVE =
    /(?:v-[\w-]+|[@:#](?=[\w[{(<]))(?:[\w.:-]|\[[^\]\n]*\]|\{[^}\n]*\}|\([^)\n]*\)|<[^>\n]*>)*/y;
  const PLAIN_ATTR = /[A-Za-z_][\w-]*(?==["'])/y;
  const STRING = /'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`/y;
  const NUMBER = /\d[\d_]*(?:\.\d+)?/y;
  const WORD = /[A-Za-z_$][\w$]*/y;
  const BLANK = /_{3,}/y;

  function codeHighlight(src) {
    if (/^\w+$/.test(src)) return [["", src]]; // a single word has nothing to tell apart
    const out = [];
    const put = (type, text) => {
      if (!text) return;
      const last = out[out.length - 1];
      if (last && last[0] === type) last[1] += text;
      else out.push([type, text]);
    };
    const match = (re, i) => {
      re.lastIndex = i;
      const m = re.exec(src);
      return m ? m[0] : "";
    };
    const nested = (code) => codeHighlight(code).forEach(([type, text]) => put(type, text));

    // An attribute value: Vue bindings hold JavaScript, other attributes hold text
    const value = (i, isBinding) => {
      const quote = src[i];
      const end = src.indexOf(quote, i + 1);
      if (end < 0) {
        put("", quote);
        return i + 1;
      }
      if (isBinding) {
        put("str", quote);
        nested(src.slice(i + 1, end));
        put("str", quote);
      } else put("str", src.slice(i, end + 1));
      return end + 1;
    };

    // The inside of a tag, up to and including its closing bracket
    const attributes = (i) => {
      while (i < src.length) {
        const end = match(/\s*\/?>/y, i);
        if (end) {
          put("tag", end);
          return [i + end.length, end.includes("/")];
        }
        const name = match(/[^\s=>"'/]+/y, i);
        if (name) {
          i += name.length;
          name
            .split(/(_{3,})/)
            .forEach((part) => put(/^_{3,}$/.test(part) ? "blank" : "attr", part));
          const eq = match(/=(?=["'])/y, i);
          if (eq) {
            put("", eq);
            i = value(i + 1, /^(?:v-|[@:#])/.test(name));
          }
        } else put("", src[i++]);
      }
      return [i, false];
    };

    let i = 0;
    let depth = 0; // how many elements are open; above 0 we are in template text
    while (i < src.length) {
      const c = src[i];
      let m;

      if ((m = match(/<!--[\s\S]*?-->/y, i))) {
        put("com", m);
        i += m.length;
        continue;
      }
      // A tag, but not a generic such as ref<number> or a comparison such as a<b
      if ((m = match(/<\/?[A-Za-z][\w.-]*/y, i)) && (depth || !/[\w$)]/.test(src[i - 1] || ""))) {
        put("tag", m);
        const [next, selfClosed] = attributes(i + m.length);
        i = next;
        const name = m.replace(/^<\/?/, "").toLowerCase();
        if (m[1] === "/") depth = Math.max(0, depth - 1);
        else if (!selfClosed && !VOID.has(name)) depth++;
        continue;
      }
      if (src.startsWith("{{", i)) {
        const end = src.indexOf("}}", i);
        if (end > 0) {
          put("tag", "{{");
          nested(src.slice(i + 2, end));
          put("tag", "}}");
          i = end + 2;
          continue;
        }
      }
      if (depth) {
        if ((m = match(BLANK, i))) put("blank", m);
        else put("", (m = c));
        i += m.length;
        continue;
      }

      // "// template: <p>" only labels the markup, so the markup keeps its colours
      if (
        (m = match(/\/\/[^<\n]*:\s*(?=<[A-Za-z])/y, i) || match(/\/\/[^\n]*|\/\*[\s\S]*?\*\//y, i))
      ) {
        put("com", m);
        i += m.length;
        continue;
      }
      // Attributes shown without their tag
      if (/^\s*$/.test(src.slice(src.lastIndexOf("\n", i - 1) + 1, i)) || src[i - 1] === " ") {
        m = match(PLAIN_ATTR, i) || (/[?]/.test(src.slice(0, i)) ? "" : match(DIRECTIVE, i));
        if (m) {
          put("attr", m);
          i += m.length;
          if (/^=["']/.test(src.slice(i, i + 2))) {
            put("", "=");
            i = value(i + 1, /^(?:v-|[@:#])/.test(m));
          }
          continue;
        }
      }
      if ((m = match(BLANK, i))) put("blank", m);
      else if ((m = match(STRING, i))) put("str", m);
      else if ((m = match(NUMBER, i))) put("num", m);
      else if ((m = match(WORD, i))) {
        const rest = src.slice(i + m.length);
        const isProperty = src[i - 1] === "." && src[i - 2] !== ".";
        if (/^(?:<[^\n]*>)?\(/.test(rest) && !(KEYWORDS.has(m) && !isProperty)) put("fn", m);
        else if (isProperty || /^\??:(?!:)/.test(rest)) put("prop", m);
        else if (KEYWORDS.has(m)) put("kw", m);
        else if (CONSTANTS.has(m)) put("num", m);
        else if ((TYPES.has(m) && /(?:[:<|]|\bas)\s*$/.test(src.slice(0, i))) || /^[A-Z]/.test(m))
          put("type", m);
        else put("", m);
      } else put("", (m = c));
      i += m.length;
    }
    return out;
  }

  codeHighlight.lines = (lines) => {
    const result = [[]];
    codeHighlight(lines.join("\n")).forEach(([type, text]) =>
      text.split("\n").forEach((part, k) => {
        if (k) result.push([]);
        if (part) result[result.length - 1].push([type, part]);
      }),
    );
    return result;
  };

  // A capitalised opening word, or three plain words in a row outside quotes and markup,
  // means a sentence
  const isProse = (s) =>
    /^[A-Z][a-z]+ |(?:^|\s)[A-Za-z’']+,? [a-z’']+,? [A-Za-z’']+(?=[\s,.]|$)/.test(
      s.replace(/"[^"]*"|'[^']*'|`[^`]*`|<[^>]*>/g, '""'),
    ) && !/^(?:const|let|import|export|async|function|return) /.test(s);
  const hasSyntax = (s) => /[(){}<>=[\]@#:$`]|\w\.\w|^[.:]/.test(s);
  codeHighlight.isCode = (list) =>
    list.length > 0 &&
    list.every((s) => !isProse(s) && (hasSyntax(s) || !/\s/.test(s))) &&
    list.filter(hasSyntax).length * 2 >= list.length;

  window.codeHighlight = codeHighlight;
})();
