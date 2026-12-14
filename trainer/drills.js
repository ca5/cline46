// プログラマー・Linux Shell・Vim・CLine46 記号特化ドリル集
(function () {
const CATEGORIES = [
  {
    id: "symbols",
    name: "記号特訓 (L1)",
    short: "記号",
    desc: "CLine46 の Layer 1 記号・括弧・テンキーを集中的に体に染み込ませる",
    submodes: [
      { id: "brackets", name: "括弧 & 比較 () [] {} <>" },
      { id: "quotes_ops", name: "クォート & 演算子 \" ' ` ~ = + * / ^" },
      { id: "shell_syms", name: "Shell/Vim頻出 | & ! ? : ; @ # $ % \\ _" },
      { id: "numpad", name: "左手テンキー & ポート番号・IP" },
      { id: "all_syms", name: "全記号ミックス" },
    ],
  },
  {
    id: "shell",
    name: "Linux / Shell",
    short: "Shell",
    desc: "パイプ・リダイレクト・正規表現・awk/sed/grep/find/jq/git/docker/ssh",
    submodes: [
      { id: "pipes", name: "パイプ & テキスト処理" },
      { id: "git_dev", name: "Git & 開発コマンド" },
      { id: "infra", name: "SSH / Docker / システム管理" },
      { id: "all_shell", name: "Shell ランダム" },
    ],
  },
  {
    id: "vim",
    name: "Vim モーション & Ex",
    short: "Vim",
    desc: "テキストオブジェクト・レジスタ・置換・正規表現・コマンドライン操作",
    submodes: [
      { id: "motions", name: "テキストオブジェクト & モーション" },
      { id: "ex_cmds", name: "Ex コマンド & 置換 (:%s)" },
      { id: "vim_regex", name: "検索・レジスタ・マクロ" },
      { id: "all_vim", name: "Vim 総合" },
    ],
  },
  {
    id: "code",
    name: "プログラミング",
    short: "Code",
    desc: "TypeScript / Python / Rust / Go / SQL / Regex の実践スニペット",
    submodes: [
      { id: "ts", name: "TypeScript / JS" },
      { id: "py_rs_go", name: "Python / Rust / Go" },
      { id: "sql_regex", name: "SQL & 正規表現" },
      { id: "all_code", name: "全言語ミックス" },
    ],
  },
  {
    id: "prose",
    name: "技術英文 & Commit",
    short: "英文",
    desc: "PRコメント・Commitメッセージ・技術ドキュメントの自然な文章入力",
    submodes: [
      { id: "commits", name: "Conventional Commits & PR" },
      { id: "docs", name: "技術ドキュメント英文" },
    ],
  },
  {
    id: "weak",
    name: "苦手キー集中特訓",
    short: "苦手特訓",
    desc: "これまでのミス率・打鍵速度データから苦手な文字だけを動的生成",
    submodes: [
      { id: "adaptive", name: "自動抽出（ミス多い / 遅いキー）" },
    ],
  },
];

const POOLS = {
  symbols: {
    brackets: [
      "() [] {} <> (()) [[]] {{}} <<>>",
      "foo(bar[0]) { return x < y && y > z; }",
      "Array<Record<string, number[]>>",
      "({ id, tags: [first, ...rest] }) => ({ id, first })",
      "[[ -f ~/.zshrc ]] && echo \"ok\" || echo \"ng\"",
      "map[string][]interface{} { \"key\": []int{1, 2, 3} }",
      "Result<Option<Vec<(u32, String)>>, Box<dyn Error>>",
      "<div><span>{items[0]?.name}</span></div>",
      "(a + b) * [c - d] / {e % f} <= (g >> 1)",
      "fn<T>(xs: &[T]) -> Option<&T> { xs.get(0) }",
    ],
    quotes_ops: [
      "`~` `~` ~/projects `echo $HOME` ~user",
      "\"hello\" 'world' `template ${val}` ~= ^caret^",
      "a = 1 + 2 - 3 * 4 / 5 % 6 ^ 7",
      "x += 1; y -= 2; z *= 3; w /= 4; n %= 2;",
      "`git rev-parse --short HEAD` && echo \"ok\"",
      "const msg = `path: ~/app/${env ?? 'dev'} (${count})`;",
      "regex =~ /^[a-z0-9_-]+$/ && val != \"\"",
      "2^8 = 256, 2^10 = 1024, ~0xff == -256",
      "echo 'single' \"double\" `backtick` ~/tilde",
      "diff = (cur - prev) / total * 100.0; // +12.5%",
    ],
    shell_syms: [
      "| & ! ? : ; @ # $ % \\ _ ~ ` ^",
      "cmd1 | cmd2 && cmd3 || cmd4; # comment",
      "user@host:~/dir$ export FOO_BAR=\"$BAZ:100%\"",
      "s/foo\\/bar/baz\\_qux/g; !important? yes:no",
      "echo \"$HOME\" && ls -la ~/.ssh/id_ed25519 # key",
      "a && b || !c ? d : e; @decorator #tag $var",
      "path\\to\\file.txt | grep -E '^#|^$' | wc -l",
      "if [[ $status != 0 ]]; then exit 1; fi",
      "curl -H \"Accept: application/json\" https://a.io?q=1&p=2",
      "awk -F':' '{print $1 \" -> \" $NF}' /etc/passwd",
    ],
    numpad: [
      "123 456 789 0 1024 2048 4096 8080 3000",
      "192.168.0.1:8080 127.0.0.1:5432 10.0.0.254:443",
      "2026-12-13T15:30:00+09:00",
      "chmod 0755 script.sh && chmod 0600 ~/.ssh/id_rsa",
      "0x00ff 0x1d50 0x615e 64-bit 3.141592 99.95%",
      "v1.4.2 -> v2.0.0-rc.1 (build #4829)",
      "0123456789 9876543210 147 258 369 0.00",
      "http://localhost:3000/api/v2/users/42?limit=50&offset=100",
    ],
  },

  shell: {
    pipes: [
      "ls -la ~/.config/ | grep -E '^\\.'",
      "find . -name '*.ts' -not -path './node_modules/*' | xargs wc -l",
      "cat access.log | awk '{print $1}' | sort | uniq -c | sort -nr | head -n 20",
      "curl -sSL https://api.example.com/v1/items | jq '.[] | {id, name}'",
      "rg -n --glob '*.keymap' 'BT_SEL|tog_ls' config/",
      "sed -i 's/foo\\/bar/baz\\/qux/g' config.yaml && echo \"done\"",
      "ps aux | grep -v grep | awk '$3 > 50.0 {print $2, $11}'",
      "cut -d',' -f1,3 data.csv | sort -u > unique_ids.txt",
      "tr '[:upper:]' '[:lower:]' < input.txt | tee output.txt",
      "diff -u old.conf new.conf | grep -E '^[+-]' | less -R",
      "tar -czvf backup_$(date +%Y%m%d).tar.gz ~/projects/app/",
      "xargs -I{} mv {} {}.bak < files.list",
    ],
    git_dev: [
      "git log --oneline --graph --decorate -n 15",
      "git rebase -i HEAD~3 && git push --force-with-lease",
      "git diff --stat main...HEAD | tail -n 1",
      "git stash push -m \"wip: keymap layer_1\" && git checkout -b feat/tilde",
      "git grep -n 'TODO\\|FIXME' -- '*.ts' '*.tsx'",
      "npm run test -- --watch=false --coverage",
      "python3 -m http.server 8000 --directory trainer/",
      "export PATH=\"$HOME/.local/bin:$PATH\" && source ~/.zshrc",
      "env NODE_ENV=production PORT=3000 node dist/index.js 2>&1 | tee app.log",
      "gh pr list --state open --json number,title | jq -r '.[] | \"#\\(.number) \\(.title)\"'",
    ],
    infra: [
      "ssh -i ~/.ssh/id_ed25519 user@192.168.1.10 -L 8080:localhost:3000",
      "docker compose logs -f --tail=100 app 2>&1 | grep -i error",
      "docker ps --format 'table {{.Names}}\\t{{.Status}}\\t{{.Ports}}'",
      "systemctl status nginx --no-pager && journalctl -u nginx -n 50",
      "rsync -avz --delete --exclude '.git' ./dist/ deploy@srv:/var/www/app/",
      "df -h | awk '$5+0 >= 80 {print $1, $5, $6}'",
      "ss -tulpn | grep -E ':(80|443|5432)\\b'",
      "kubectl get pods -A -o wide | grep -v Running",
      "openssl x509 -in cert.pem -noout -dates -subject",
      "crontab -l | grep -v '^#' | awk '{print $1,$2,$3,$4,$5}'",
    ],
  },

  vim: {
    motions: [
      "ci\" di( yi{ va[ dap cit dt; cf)",
      "gg=G G$ 0w ^f( df/ ct_ 3j5k zz",
      "vi\"p yi) P ci' di` va> ya{ =a}",
      "f\" ; , t) T( F/ % * # n N",
      "dd yy p P u . >> << == J gqap",
      "w b e ge W B E gE 0 ^ $ g_",
      "ciw diW yiw viw~ gUiw guiw",
      "dt, df. ct: cf= vt) yf] da\" ca'",
      "12G 45gg H M L zt zz zb",
      "ma 'a `a d'a y`a '' `` `. '^",
    ],
    ex_cmds: [
      ":wq :q! :x :wqa :e ~/.config/nvim/init.lua",
      ":%s/old_name/new_name/gc",
      ":%s/^\\s\\+$//e",
      ":set number relativenumber expandtab shiftwidth=2",
      ":vsp config/CLine46.keymap | :sp README.md",
      ":g/^$/d | :g/^#/d",
      ":10,25s/LC(/LG(/g",
      ":!git diff % && echo \"ok\"",
      ":r !date +%Y-%m-%d",
      ":noh | :ls | :bnext | :bd!",
      ":tabnew +/default_layer config/CLine46.keymap",
      ":%s/\\v(foo|bar)/\\1_baz/gc",
    ],
    vim_regex: [
      "/^func\\s\\+\\w\\+(",
      "?<div[^>]*>",
      "\"+y \"*p \"_dd \"0p \"ayiw \"ap",
      "qa0i- j q 10@a @@",
      "/\\v[0-9]{1,3}(\\.[0-9]{1,3}){3}",
      ":vimgrep /BT_SEL/j config/*.keymap | :copen",
      ":%s/\\<foo\\>/bar/g",
      "\"_ci\"hello\" \"+yy \"+P",
      "/TODO\\|FIXME\\|HACK",
      ":s/\\(\\w\\+\\) = \\(.*\\)/const \\1 = \\2;/",
    ],
  },

  code: {
    ts: [
      "const res = items.filter((x) => x?.id !== null).map(({ id, name }) => `${id}: ${name}`);",
      "export type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };",
      "async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {",
      "const map = new Map<string, number>(entries.map(([k, v]) => [k.trim(), v ?? 0]));",
      "const [state, setState] = useState<Record<string, boolean>>({});",
      "if (!/^https?:\\/\\//.test(url)) throw new Error(`Invalid URL: ${url}`);",
      "const sum = nums.reduce((acc, n) => acc + (Number.isFinite(n) ? n : 0), 0);",
      "const cfg = { ...DEFAULT_CONFIG, timeoutMs: Number(process.env.TIMEOUT ?? 5000) };",
    ],
    py_rs_go: [
      "res = {k: v for k, v in data.items() if v is not None and not k.startswith('_')}",
      "with open(Path('~/.config/app.json').expanduser(), 'r', encoding='utf-8') as f:",
      "fn parse<T: FromStr>(s: &str) -> Result<Vec<T>, T::Err> { s.split(',').map(str::parse).collect() }",
      "let map: HashMap<String, usize> = words.iter().fold(HashMap::new(), |mut acc, w| { *acc.entry(w.to_string()).or_insert(0) += 1; acc });",
      "if err := json.Unmarshal(body, &cfg); err != nil { return fmt.Errorf(\"decode: %w\", err) }",
      "for i, item := range items { if item.Active && item.Score >= 0.8 { out = append(out, item.ID) } }",
      "def retry(max_attempts: int = 3, delay: float = 0.5) -> Callable[[F], F]:",
      "match rx.recv_timeout(Duration::from_millis(250)) { Ok(msg) => handle(msg), Err(_) => break }",
    ],
    sql_regex: [
      "SELECT u.id, COUNT(*) AS cnt FROM users u WHERE u.created_at >= '2026-01-01' GROUP BY u.id HAVING cnt > 5;",
      "INSERT INTO audit_logs (actor, action, payload) VALUES ($1, 'update', '{\"ok\":true}') RETURNING id;",
      "UPDATE sessions SET expires_at = NOW() + INTERVAL '7 days' WHERE token = $1 AND revoked_at IS NULL;",
      "/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/",
      "/^(?:https?:\\/\\/)?([\\w.-]+)(?::(\\d+))?(\\/[^?#]*)?(?:\\?([^#]*))?$/",
      "/\\b(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\.(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\b/",
      "SELECT COALESCE(meta->>'env', 'prod') AS env, AVG(latency_ms)::numeric(10,2) FROM metrics GROUP BY 1;",
    ],
  },

  prose: {
    commits: [
      "feat(keymap): add grave (`) and tilde (~) to layer_1 for shell and markdown",
      "fix(ble): clear stale pairing slot before binding Windows host on BT 4",
      "refactor(parser): replace nested if-else blocks with table-driven dispatch",
      "chore(ci): pin ZMK west.yml revisions to avoid unexpected upstream breakage",
      "docs(readme): document Mac US / Windows JIS layout-shift switching workflow",
      "Looks good to me! Could we extract `normalizeKey()` into a helper and add a unit test for edge cases?",
      "Nit: prefer `const` over `let` here since `entries` is never reassigned after initialization.",
      "This fixes #142 by ensuring `&tog_ls_off` runs whenever switching back from BT 4 to BT 0-3.",
    ],
    docs: [
      "Split ortholinear keyboards reduce finger travel by placing symbols and navigation directly under your home row.",
      "Hold the left thumb Space key to access Layer 1, where numbers sit on the left hand and symbols sit on the right.",
      "When switching from Windows (JIS) to macOS (US), the macro disables layout-shift and returns to Layer 0 automatically.",
      "Consistent practice on real shell pipelines, Vim motions, and bracket pairs builds muscle memory much faster than plain words.",
      "Focus on accuracy first: hitting the right layer key cleanly without looking down will naturally push your speed past 70 WPM.",
      "In Vim, combining operators like `c`, `d`, and `y` with text objects such as `i\"`, `a(`, and `i{` makes editing effortless.",
    ],
  },
};

function shuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// 苦手文字リストから実践的なドリル文字列を動的生成
function generateWeakKeyDrills(weakChars, count = 6) {
  const targets = weakChars.length > 0 ? weakChars.slice(0, 8) : ["~", "`", "^", "|", "{", "}", "\\", "$"];
  const allSentences = [
    ...Object.values(POOLS.symbols).flat(),
    ...Object.values(POOLS.shell).flat(),
    ...Object.values(POOLS.vim).flat(),
    ...Object.values(POOLS.code).flat(),
  ];

  // 苦手文字を多く含む既存の実践スニペットを優先抽出
  const scored = allSentences
    .map((text) => {
      let score = 0;
      for (const ch of text) {
        const idx = targets.indexOf(ch);
        if (idx !== -1) score += (targets.length - idx);
      }
      return { text, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  const selected = [];

  // 最初の2問は苦手文字のピンポイント反復パターンを生成
  const pattern1 = [];
  for (let i = 0; i < 6; i++) {
    const a = targets[i % targets.length];
    const b = targets[(i + 1) % targets.length];
    pattern1.push(`${a}${b}${a}`);
  }
  selected.push(pattern1.join(" "));

  const words = ["foo", "bar", "app", "cmd", "git", "vim", "src", "val", "key", "env"];
  const pattern2 = [];
  for (let i = 0; i < 6; i++) {
    const sym = targets[i % targets.length];
    const w = words[(i * 3) % words.length];
    pattern2.push(`${sym}${w}${sym}`);
  }
  selected.push(pattern2.join(" "));

  // 残りは苦手文字を多く含む実践スニペットからランダム抽出
  const topPool = shuffle(scored.slice(0, Math.max(12, count * 2)).map((x) => x.text));
  for (const s of topPool) {
    if (selected.length >= count) break;
    if (!selected.includes(s)) selected.push(s);
  }

  return selected;
}

function getDrills(categoryId, submodeId, count = 6, weakChars = []) {
  if (categoryId === "weak") {
    return generateWeakKeyDrills(weakChars, count);
  }

  const catPool = POOLS[categoryId];
  if (!catPool) return [];

  let pool;
  if (submodeId.startsWith("all_") || !catPool[submodeId]) {
    pool = Object.values(catPool).flat();
  } else {
    pool = catPool[submodeId];
  }

  const shuffled = shuffle(pool);
  const result = [];
  while (result.length < count) {
    result.push(shuffled[result.length % shuffled.length]);
    if (result.length >= pool.length && pool.length < count) {
      // 重複最小化のため再シャッフル
      const extra = shuffle(pool);
      for (const item of extra) {
        if (result.length >= count) break;
        result.push(item);
      }
      break;
    }
  }
  return result.slice(0, count);
}

window.CLineDrills = {
  CATEGORIES,
  getDrills,
  generateWeakKeyDrills,
};
})();
