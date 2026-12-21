# 例子：一个 Go 项目的 release

以一个真实的 Go 项目为例——CLI + 守护进程，vendored 依赖、`go test`、一个 e2e 脚本。
每一段都能照抄：取数命令、图 URL 的形状、release notes 的骨架。

数字来自一个真实的仓（`internal/*` 十几个包、56 个提交），换成你自己的项目时只改取数那一步。

## 一、取数

发版脚本里先跑这些，产出后面图要用的数字。

### 1. 分类统计（只数 git 跟踪的文件）

```sh
git ls-files -z | xargs -0 wc -l          # 每个文件多少行
```

按路径归类，顺序有讲究——先认测试，再认构建，剩下的是开发：

| 类别 | 认什么 |
|---|---|
| 🧪 测试 | `*_test.go`、`test/`、`testdata/` |
| 🏗️ 构建 | `dist/`、`go.mod`、`go.sum`、`.gitignore` |
| 🛠️ 开发 | 其余 `.go`、`cmd/`、内嵌进二进制的资源 |
| 📦 依赖 | `vendor/` —— **单列**，别进占比 |
| 📄 文档 | `docs/`、`README.md` |

### 2. 每包覆盖

```sh
git ls-files 'internal/*/*.go' | grep -v '_test\.go$'   # 开发
git ls-files 'internal/*/*_test.go'                     # 测试
```

按 `internal/<pkg>` 分组，得到每包的 开发行 / 测试行。

### 3. 依赖

```sh
grep -c '// indirect' go.mod        # 间接依赖数
grep '^# ' vendor/modules.txt      # vendored 模块清单
```

按模块前缀把 `vendor/` 的行数归到每个模块，得到体积排行。

### 4. 测试规模

```sh
go test -count=1 ./... 2>&1 | grep -c '^ok'      # 通过的包数
grep -rho '^func Test[A-Za-z0-9_]*' --include='*_test.go' . | wc -l
grep -rho '^func Fuzz[A-Za-z0-9_]*' --include='*_test.go' . | wc -l
```

### 5. 本仓包之间的依赖

```sh
grep -rho 'github.com/<org>/<repo>/internal/[a-z]*' --include='*.go' internal cmd
```

去重成 `包 → 包` 的边，画架构图用。

### 6. 时间

```sh
git log --format='%ad' --date=short | sort | uniq -c          # 每日提交
git log --format='%ad' --date=format:'%H' | sort | uniq -c    # 按小时
git log --reverse --format='COMMIT|%ad' --date=iso --numstat -- ':!vendor' ':!dist'
```

最后一条给累计行数（排除 `vendor/` 和 `dist/`，否则第一条提交就把曲线顶到天花板）。

## 二、生成图

每张图一条 URL，参数是扁平的，标签里有 `/` `:` `,` 这类字符时按 [SKILL.md](../SKILL.md) 的 URL 规则处理。

| 位置 | 图 | 参数形状 |
|---|---|---|
| 版本画像 | 分类占比 | `type=pie&labels=开发,测试,构建,文档&values=10222,12843,930,1006` |
| 版本画像 | 每包覆盖 | `type=butterfly&labels=join,daemon,rules&left=开发:2452,1840,1410&right=测试:2465,2104,1607&line=测试/开发:1.01,1.14,1.14` |
| 依赖面 | 体积排行 | `type=hbar&labels=brotli,x/sys,sonic&values=260548,231048,218320` |
| 架构 | 包依赖 | `/draw/arch2?title=…&n=cmd;fe;cmd/gonet;CLI&n=join;svc;join;客户端&e=cmd;join` |
| 节奏 | 每日提交 + 累计行 | `type=combo&labels=12-17,12-18&series=提交:6,1&line=累计行:1200,3400` |
| 节奏 | 提交按小时 | `type=bar&labels=00,01,…,23&values=1,0,1,…` |
| 节奏 | 提交日历 | `type=calendar&layout=month&start=2026-12-01&ev=2026-12-21;提交;a1b2c3;09:12` |
| 规划 | 路线图结构 | `/draw/mindmap?title=…&n=gonet/客户端/gonet tun&n=gonet/协议加固/KCP 重路由` |
| 规划 | 路线图状态 | `type=table&cols=章节,条目,状态&rows=客户端:gonet tun:⬜ 待做` |
| 规划 | 优先级 | `type=quadrant&quadrants=顺手做,马上做,先放着,排期做&items=KCP 重路由@0.78,0.72` |
| 健康 | 测试/开发比 | `type=gauge&title=测试÷开发&value=1.26&max=2` |

**双翼图（butterfly）是这批里最值的**：左翼开发、右翼测试、中轴外叠一条独立标尺的比例线——一张图三个维度，而「哪个包测得不够」正是发版时最该被看见的事。

## 三、release notes 骨架

```markdown
## v0.6.0 —— <一句话：这个版本解决什么>

### 版本画像
![分类占比](pie URL)
![每包覆盖](butterfly URL)

### 变更
**新增** / **修复** / **破坏性变更** —— 按用户能感知的方式分组，不按 commit

### 升级
要不要改配置、要不要重启、凭据要不要重发

### 验证
`go test ./...`、`bash test/e2e.sh`、冒烟命令

### 风险面
![依赖体积](hbar URL)
新增了哪些外部依赖、运行时成本变了多少

### 已知问题 / 没做的
写清楚比不写好
```

## 四、这个例子里踩到的

- **`vendor/` 有 211 万行，是本仓代码的 67 倍**——放进同一张占比图会把三个类别压成一条线。单列，或者只给「依赖：N 个模块 / M 行」。
- **提交历史只有 5 天、没有 tag**：时间图很窄，趋势图（`line` / `combo`）根本画不出来。**趋势的前提是先打 tag + 存快照**（`docs/stats/<tag>.md`）。
- **口径必须固定**：物理行还是逻辑行、算不算 vendor、只数 git 跟踪的文件还是数工作区——口径一改，跨版本就不可比。
- **测试代码比开发代码多**（12.8k vs 10.2k）：这个形状值得在发版时看得见，所以「测试÷开发」那个 gauge 留着。
- **emoji 条 vs draw 图**：行数少、要能 diff、不能依赖网络时用 emoji 条（见 [github-release.md](github-release.md) 第七节）；多维度、要交互、要精确时用 draw。
