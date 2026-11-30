---
x-title: 七つの参考チャート — どこまで描けるか
x-desc: 'x-cmd/draw の実例: 公開された参考チャート七つ（エージェントの順位表、家庭内ネットワーク、CI パイプライン、人物ネットワーク、アニメーションイラスト）を一つずつ照合する。描けるところは URL、描けないところは率直な理由。'
x-sidebar: 参考チャート
x-keywords: '参考チャート, エージェント順位表, 家庭内ネットワーク, CI パイプライン, 人物ネットワーク, draw の実例, frontierharness'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw の実例: 参考チャート'
      inLanguage: 'ja'
      about: 'x-cmd/draw 12-reference-examples'
---

# 七つの参考チャート — どこまで描けるか

他人のチャートを見るたびに問う。これは描けるか。このページは公開された参考を七つ、一つずつ照合する。**描けるところは URL、描けないところは率直な理由**。

参考は次のとおり。FrontierHarness の AI コーディング・エージェント順位表、r/homelab 風の家庭内ネットワーク、CI パイプライン、
人物ネットワーク、そして illos.dev のアニメーション SVG イラスト。

下のデータは実在する。順位表は FrontierHarness が公開した評価結果を使い、人物ネットワークは小説の共起データセットを使う。

## 1. AI コーディング・エージェントの harness

> 参考: frontierharness.org — harness ごとに一点、合格率対コスト。

写す価値があるのはこれだ。x 軸は金（タスクあたりの中央コスト）、y 軸は成績（合格率）。**各点は名前を持つ** — 名前のない順位表の散布図は読めない。

```text
https://x-cmd.com/draw?type=scatter&x=3.47,3.28,18.34,2.43,4.58,3.46,4.75,3.65,4.72,1.05,3.24,2.9&y=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&names=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&logx=1&xname=Median%20cost%20per%20task%20%28USD%29&yname=Pass%20rate%20%28%25%29&title=AI%20coding%20agent%20harnesses&w=760
```

[![AI コーディング・エージェントの harness](https://x-cmd.com/draw?type=scatter&x=3.47,3.28,18.34,2.43,4.58,3.46,4.75,3.65,4.72,1.05,3.24,2.9&y=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&names=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&logx=1&xname=Median%20cost%20per%20task%20%28USD%29&yname=Pass%20rate%20%28%25%29&title=AI%20coding%20agent%20harnesses&w=760)](https://x-cmd.com/draw/explore?type=scatter&x=3.47,3.28,18.34,2.43,4.58,3.46,4.75,3.65,4.72,1.05,3.24,2.9&y=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&names=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&logx=1&xname=Median%20cost%20per%20task%20%28USD%29&yname=Pass%20rate%20%28%25%29&title=AI%20coding%20agent%20harnesses&w=760)

このチャートを支える新しいパラメータは二つ。`names=` は各点に名前を付け、`logx=1` は x 軸を対数スケールにする（コストは 1 ドルから
18 ドル。線形軸では十二点のうち十が左三分の一に寄る）。軸にも名前がある。`xname=` / `yname=`。

## 2. 同じデータを順位として

> 参考: 同じサイトの順位表 — 順位の表。

散布は関係を示し、順位は順序を示す。同じデータ、別の顔。

```text
https://x-cmd.com/draw?type=hbar&labels=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&values=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&title=Pass%20rate%20by%20harness%20%28%25%29&w=760
```

[![harness 別の合格率](https://x-cmd.com/draw?type=hbar&labels=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&values=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&title=Pass%20rate%20by%20harness%20%28%25%29&w=760)](https://x-cmd.com/draw/explore?type=hbar&labels=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&values=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&title=Pass%20rate%20by%20harness%20%28%25%29&w=760)

合格率で並べ、値を端に置いた棒。誰が先かは点の位置を読まずに一目で分かる。

## 3. 家庭内ネットワーク

> 参考: Goblinmine/homelab-diagram — r/homelab 風のネットワーク図。

あれはポスター級だ。パネル、アイコン、表。draw はその密度に届かない。ただし**トポロジ**は本業である。

```text
https://x-cmd.com/draw/arch2?n=inet;ext;Internet;WAN;r0c1&n=router;sec;Router;OpenWrt;r1c1&n=switch;svc;Switch;2.5G;r2c1&n=ap;fe;Wi-Fi%20AP;Wi-Fi%206;r2c3&n=nas;db;NAS;4x12TB;r3c0&n=ha;be;Home%20Assistant;automations;r3c1&n=jelly;fe;Jellyfin;media;r3c2&n=pihole;be;Pi-hole;DNS;r3c3&e=inet;router;WAN&e=router;switch;LAN&e=switch;ap;PoE&e=switch;nas;2.5G&e=switch;ha;2.5G&e=switch;jelly;2.5G&e=switch;pihole;2.5G&b=LAN%20192.168.1.0/24;router%20switch%20nas%20ha%20jelly%20pihole&b=Wi-Fi%20192.168.10.0/24;ap&title=Home%20network&w=760
```

[![家庭内ネットワーク](https://x-cmd.com/draw/arch2?n=inet;ext;Internet;WAN;r0c1&n=router;sec;Router;OpenWrt;r1c1&n=switch;svc;Switch;2.5G;r2c1&n=ap;fe;Wi-Fi%20AP;Wi-Fi%206;r2c3&n=nas;db;NAS;4x12TB;r3c0&n=ha;be;Home%20Assistant;automations;r3c1&n=jelly;fe;Jellyfin;media;r3c2&n=pihole;be;Pi-hole;DNS;r3c3&e=inet;router;WAN&e=router;switch;LAN&e=switch;ap;PoE&e=switch;nas;2.5G&e=switch;ha;2.5G&e=switch;jelly;2.5G&e=switch;pihole;2.5G&b=LAN%20192.168.1.0/24;router%20switch%20nas%20ha%20jelly%20pihole&b=Wi-Fi%20192.168.10.0/24;ap&title=Home%20network&w=760)](https://x-cmd.com/draw/explore/arch2?n=inet;ext;Internet;WAN;r0c1&n=router;sec;Router;OpenWrt;r1c1&n=switch;svc;Switch;2.5G;r2c1&n=ap;fe;Wi-Fi%20AP;Wi-Fi%206;r2c3&n=nas;db;NAS;4x12TB;r3c0&n=ha;be;Home%20Assistant;automations;r3c1&n=jelly;fe;Jellyfin;media;r3c2&n=pihole;be;Pi-hole;DNS;r3c3&e=inet;router;WAN&e=router;switch;LAN&e=switch;ap;PoE&e=switch;nas;2.5G&e=switch;ha;2.5G&e=switch;jelly;2.5G&e=switch;pihole;2.5G&b=LAN%20192.168.1.0/24;router%20switch%20nas%20ha%20jelly%20pihole&b=Wi-Fi%20192.168.10.0/24;ap&title=Home%20network&w=760)

ルータ、スイッチ、四つのサービス、アクセスポイント。二つのサブネットを境界フレームに入れる。辺の文字（2.5G、PoE）はリンクの情報であり、飾りではない。

## 4. 一つのパイプライン

> 参考: 手順を説明する短い動画。

工程図は箱が明瞭さを上回ると崩れる。draw のフロー図にあるものはちょうど三つ。状態、判断、終端。

```text
https://x-cmd.com/draw/lifecycle?n=commit;terminal;%E6%8F%90%E4%BA%A4;push%20/%20PR;r0c0&n=lint;state;%E9%9D%99%E6%80%81%E6%A3%80%E6%9F%A5;eslint%20%2B%20tsc;r1c0&n=lintok;decision;%E9%80%9A%E8%BF%87%3F;;r2c0&n=unit;state;%E5%8D%95%E5%85%83%E6%B5%8B%E8%AF%95;vitest;r2c1&n=unitok;decision;%E9%80%9A%E8%BF%87%3F;;r3c1&n=build;state;%E6%9E%84%E5%BB%BA%E9%95%9C%E5%83%8F;docker%20buildx;r3c2&n=staging;state;%E9%83%A8%E7%BD%B2%20staging;k8s;r4c2&n=gate;decision;%E5%86%92%E7%83%9F%E9%80%9A%E8%BF%87%3F;;r5c2&n=prod;state;%E5%85%A8%E9%87%8F%E5%8F%91%E5%B8%83;canary;r6c2&n=done;terminal;%E4%B8%8A%E7%BA%BF;;r7c2&n=fail;terminal;%E5%A4%B1%E8%B4%A5;%E9%80%9A%E7%9F%A5%E4%BD%9C%E8%80%85;r3c0&e=commit;lint&e=lint;lintok&e=lintok;unit;%E6%98%AF&e=lintok;fail;%E5%90%A6&e=unit;unitok&e=unitok;build;%E6%98%AF&e=unitok;fail;%E5%90%A6&e=build;staging&e=staging;gate&e=gate;prod;%E6%98%AF&e=gate;fail;%E5%90%A6&e=prod;done&title=CI%20%E6%B5%81%E6%B0%B4%E7%BA%BF&w=760
```

[![CI パイプライン](https://x-cmd.com/draw/lifecycle?n=commit;terminal;%E6%8F%90%E4%BA%A4;push%20/%20PR;r0c0&n=lint;state;%E9%9D%99%E6%80%81%E6%A3%80%E6%9F%A5;eslint%20%2B%20tsc;r1c0&n=lintok;decision;%E9%80%9A%E8%BF%87%3F;;r2c0&n=unit;state;%E5%8D%95%E5%85%83%E6%B5%8B%E8%AF%95;vitest;r2c1&n=unitok;decision;%E9%80%9A%E8%BF%87%3F;;r3c1&n=build;state;%E6%9E%84%E5%BB%BA%E9%95%9C%E5%83%8F;docker%20buildx;r3c2&n=staging;state;%E9%83%A8%E7%BD%B2%20staging;k8s;r4c2&n=gate;decision;%E5%86%92%E7%83%9F%E9%80%9A%E8%BF%87%3F;;r5c2&n=prod;state;%E5%85%A8%E9%87%8F%E5%8F%91%E5%B8%83;canary;r6c2&n=done;terminal;%E4%B8%8A%E7%BA%BF;;r7c2&n=fail;terminal;%E5%A4%B1%E8%B4%A5;%E9%80%9A%E7%9F%A5%E4%BD%9C%E8%80%85;r3c0&e=commit;lint&e=lint;lintok&e=lintok;unit;%E6%98%AF&e=lintok;fail;%E5%90%A6&e=unit;unitok&e=unitok;build;%E6%98%AF&e=unitok;fail;%E5%90%A6&e=build;staging&e=staging;gate&e=gate;prod;%E6%98%AF&e=gate;fail;%E5%90%A6&e=prod;done&title=CI%20%E6%B5%81%E6%B0%B4%E7%BA%BF&w=760)](https://x-cmd.com/draw/explore/lifecycle?n=commit;terminal;%E6%8F%90%E4%BA%A4;push%20/%20PR;r0c0&n=lint;state;%E9%9D%99%E6%80%81%E6%A3%80%E6%9F%A5;eslint%20%2B%20tsc;r1c0&n=lintok;decision;%E9%80%9A%E8%BF%87%3F;;r2c0&n=unit;state;%E5%8D%95%E5%85%83%E6%B5%8B%E8%AF%95;vitest;r2c1&n=unitok;decision;%E9%80%9A%E8%BF%87%3F;;r3c1&n=build;state;%E6%9E%84%E5%BB%BA%E9%95%9C%E5%83%8F;docker%20buildx;r3c2&n=staging;state;%E9%83%A8%E7%BD%B2%20staging;k8s;r4c2&n=gate;decision;%E5%86%92%E7%83%9F%E9%80%9A%E8%BF%87%3F;;r5c2&n=prod;state;%E5%85%A8%E9%87%8F%E5%8F%91%E5%B8%83;canary;r6c2&n=done;terminal;%E4%B8%8A%E7%BA%BF;;r7c2&n=fail;terminal;%E5%A4%B1%E8%B4%A5;%E9%80%9A%E7%9F%A5%E4%BD%9C%E8%80%85;r3c0&e=commit;lint&e=lint;lintok&e=lintok;unit;%E6%98%AF&e=lintok;fail;%E5%90%A6&e=unit;unitok&e=unitok;build;%E6%98%AF&e=unitok;fail;%E5%90%A6&e=build;staging&e=staging;gate&e=gate;prod;%E6%98%AF&e=gate;fail;%E5%90%A6&e=prod;done&title=CI%20%E6%B5%81%E6%B0%B4%E7%BA%BF&w=760)

判断のひし形は出る辺に 是/否 を載せる。読み手はどちらがどちらかを推測しなくてよい。

## 5. 人物ネットワーク

> 参考: ゲームの人物関係グラフ。

これは ECharts の重ね合わせ（`/draw/echarts?d=…`）を通る。中核のチャート種に関係グラフはまだない。人物は小説で最も共起する登場人
物で、色は家系である。

```text
https://x-cmd.com/draw/echarts?d=%7B%22title%22:%7B%22text%22:%22Game%20of%20Thrones%20%5Cu2014%20who%20meets%20whom%22%7D,%22legend%22:%7B%22data%22:%5B%22Stark%22,%22Lannister%22,%22Targaryen%22%5D,%22bottom%22:6,%22left%22:%22center%22,%22textStyle%22:%7B%22fontSize%22:11%7D%7D,%22series%22:%5B%7B%22type%22:%22graph%22,%22layout%22:%22circular%22,%22roam%22:false,%22left%22:40,%22right%22:40,%22top%22:56,%22bottom%22:44,%22label%22:%7B%22show%22:true,%22fontSize%22:11,%22position%22:%22right%22%7D,%22labelLayout%22:%7B%22moveOverlap%22:%22shiftY%22,%22hideOverlap%22:false%7D,%22edgeSymbol%22:%5B%22none%22,%22none%22%5D,%22edgeLineStyle%22:%7B%22opacity%22:0.45%7D,%22categories%22:%5B%7B%22name%22:%22Stark%22%7D,%7B%22name%22:%22Lannister%22%7D,%7B%22name%22:%22Targaryen%22%7D%5D,%22data%22:%5B%7B%22name%22:%22Tyrion%22,%22symbolSize%22:32,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Jon%22,%22symbolSize%22:28,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Sansa%22,%22symbolSize%22:25,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Jaime%22,%22symbolSize%22:25,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Bran%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Robb%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Cersei%22,%22symbolSize%22:18,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Daenerys%22,%22symbolSize%22:19,%22category%22:%22Targaryen%22%7D%5D,%22links%22:%5B%7B%22source%22:%22Bran%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Jaime%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Sansa%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Cersei%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Tyrion%22%7D%5D%7D%5D%7D&w=760&h=440
```

[![Game of Thrones — 誰が誰と会うか](https://x-cmd.com/draw/echarts?d=%7B%22title%22:%7B%22text%22:%22Game%20of%20Thrones%20%5Cu2014%20who%20meets%20whom%22%7D,%22legend%22:%7B%22data%22:%5B%22Stark%22,%22Lannister%22,%22Targaryen%22%5D,%22bottom%22:6,%22left%22:%22center%22,%22textStyle%22:%7B%22fontSize%22:11%7D%7D,%22series%22:%5B%7B%22type%22:%22graph%22,%22layout%22:%22circular%22,%22roam%22:false,%22left%22:40,%22right%22:40,%22top%22:56,%22bottom%22:44,%22label%22:%7B%22show%22:true,%22fontSize%22:11,%22position%22:%22right%22%7D,%22labelLayout%22:%7B%22moveOverlap%22:%22shiftY%22,%22hideOverlap%22:false%7D,%22edgeSymbol%22:%5B%22none%22,%22none%22%5D,%22edgeLineStyle%22:%7B%22opacity%22:0.45%7D,%22categories%22:%5B%7B%22name%22:%22Stark%22%7D,%7B%22name%22:%22Lannister%22%7D,%7B%22name%22:%22Targaryen%22%7D%5D,%22data%22:%5B%7B%22name%22:%22Tyrion%22,%22symbolSize%22:32,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Jon%22,%22symbolSize%22:28,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Sansa%22,%22symbolSize%22:25,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Jaime%22,%22symbolSize%22:25,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Bran%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Robb%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Cersei%22,%22symbolSize%22:18,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Daenerys%22,%22symbolSize%22:19,%22category%22:%22Targaryen%22%7D%5D,%22links%22:%5B%7B%22source%22:%22Bran%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Jaime%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Sansa%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Cersei%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Tyrion%22%7D%5D%7D%5D%7D&w=760&h=440)](https://x-cmd.com/draw/explore/echarts?d=%7B%22title%22:%7B%22text%22:%22Game%20of%20Thrones%20%5Cu2014%20who%20meets%20whom%22%7D,%22legend%22:%7B%22data%22:%5B%22Stark%22,%22Lannister%22,%22Targaryen%22%5D,%22bottom%22:6,%22left%22:%22center%22,%22textStyle%22:%7B%22fontSize%22:11%7D%7D,%22series%22:%5B%7B%22type%22:%22graph%22,%22layout%22:%22circular%22,%22roam%22:false,%22left%22:40,%22right%22:40,%22top%22:56,%22bottom%22:44,%22label%22:%7B%22show%22:true,%22fontSize%22:11,%22position%22:%22right%22%7D,%22labelLayout%22:%7B%22moveOverlap%22:%22shiftY%22,%22hideOverlap%22:false%7D,%22edgeSymbol%22:%5B%22none%22,%22none%22%5D,%22edgeLineStyle%22:%7B%22opacity%22:0.45%7D,%22categories%22:%5B%7B%22name%22:%22Stark%22%7D,%7B%22name%22:%22Lannister%22%7D,%7B%22name%22:%22Targaryen%22%7D%5D,%22data%22:%5B%7B%22name%22:%22Tyrion%22,%22symbolSize%22:32,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Jon%22,%22symbolSize%22:28,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Sansa%22,%22symbolSize%22:25,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Jaime%22,%22symbolSize%22:25,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Bran%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Robb%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Cersei%22,%22symbolSize%22:18,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Daenerys%22,%22symbolSize%22:19,%22category%22:%22Targaryen%22%7D%5D,%22links%22:%5B%7B%22source%22:%22Bran%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Jaime%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Sansa%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Cersei%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Tyrion%22%7D%5D%7D%5D%7D&w=760&h=440)

八人だけ。URL は 2.7KB 未満に保たないと GitHub の Camo プロキシが 414 を返す（URL が長いほどデータが多い。「チャートがデー
タそのもの」の代価である）。

## 6. アニメーション SVG イラスト — 描く役ではない

> 参考: illos.dev — 製品サイト向けのアニメーションイラスト（Shader、HUD、Isometric、Interface の様式）。

これは draw の仕事ではない。draw が描くのは**チャート**。データ、比較、関係、工程。illos が描くのは**イラスト**。雰囲気、装飾、ブラ
ンド。どちらも「SVG の図」だが、一方は編集できるままである必要がある。数を変えるとチャートが変わる。他方は見た目がよければよい。チャートにイラストのふり
をさせると、どちらも満たさない。

---

## このページの用途

- **参考は写す様式ではなく、問いである。**「エージェント順位表」は draw が答えられる問い。「人物ネットワーク」は ECharts が要る。「アニ
  メーションイラスト」は draw の問いではない。まずどの種類を見ているかを切り分ける。

- **データはリンクの中にある。**ここにあるチャートはどれも issue に貼れる URL で、数は編集できる。一つ変えるとチャートが変わる。

- **本物のデータが説得する。**順位表は公開された評価結果を使い、人物は小説から来る。おもちゃのデータのチャートは、事実のチャートよりいつも良く見える。
