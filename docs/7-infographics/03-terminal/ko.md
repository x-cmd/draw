---
x-title: 터미널 — 명령줄 세션을 macOS 창으로 그린다
x-desc: 'x-cmd/draw 터미널(`/draw/tty`). 명령 한 줄과 그 출력을 Apple 스타일 창(신호등과 제목 막대)으로 그리고, ANSI 이스케이프를 색으로 되돌린다. 매개변수: `cmd=`(내장 미니 셸이 실제로 실행한다), `out=`(날것의 ANSI 출력), `cols=`/`rows=`, `title=`, `theme=`.'
x-sidebar: 터미널
x-keywords: 터미널 화면, tty, ANSI, draw, svg, README 그림, 명령줄, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 터미널'
      inLanguage: 'ko'
      about: 'x-cmd/draw 03-terminal'
---

# 터미널 — 명령줄 세션을 macOS 창으로 그린다

README 에 «터미널 화면»을 붙이던 오래된 문제. 비트맵은 금방 낡고, 테마가 바뀔 때마다 다시 찍어야 하며, 고칠 수도 없다.
`/draw/tty` 는 **명령줄 세션을 SVG 로 그린다**. 모서리가 둥근 창에 빨강·노랑·초록 신호등과 제목 막대, 그 아래 명령 한 줄(`$` 프롬프트와 커서), 그다음 출력. 출력 안의 **ANSI 이스케이프는 색으로 돌아온다**(굵게, 흐리게, 256색, 트루컬러를 모두 알아본다).

`out=` 을 주면 그 출력을 그대로 쓴다. 빼면 **내장 미니 셸이 명령을 실제로 실행한다**. `help` 는 사용법, `echo` 는 메아리, `clear` 는 지우기(정지 그림에서는 주석 한 줄), `draw <kind> --labels A,B --values 1,2` 는 데이터를 유니코드 문자 그림으로 그린다. 모르는 명령에는 오래된 규칙이 있다. `command not found: xxx` — 이것도 그림으로 충분하다.

## 매개변수

| 매개변수 | 의미 | 기본값 |
|---|---|---|
| `cmd=` | 명령줄(창 안의 그 줄) | — |
| `out=` | 출력(ANSI 이스케이프를 담을 수 있다). 주면 미니 셸은 건너뛴다 | 미니 셸이 `cmd=` 를 실행한다 |
| `cols=` | 창 너비, 문자 열 수(20–200) | 72 |
| `rows=` | 창 높이, 줄 수(1–200. 넘치는 부분은 자른다) | 24 |
| `title=` | 제목 막대 글자 | 명령 자체 |
| `theme=` | `dark` / `light` | dark |

## 예

### 셸 안의 차트

```text
https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58
```

[![터미널 · 셸 안의 차트](https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)

미니 셸은 여섯 가지 차트를 안다 — `bar hbar pie line area gauge` — 그래서 `--labels`/`--values` 가 바뀌면 같은 그림도 바뀐다.

### 미니 셸이 자신을 설명한다

```text
https://x-cmd.com/draw/tty?cmd=help&cols=58
```

[![터미널 · help](https://x-cmd.com/draw/tty?cmd=help&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=help&cols=58)

### 자기 출력, ANSI, 제목 막대

`out=` 으로는 날것의 출력을 넘긴다(URL 인코딩한다. 줄바꿈은 `%0A`, ESC 는 `%1B`). ANSI 열은 색으로 돌아온다. CI 로그와 테스트 실행을 붙이는 바른 길이다.

```text
https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12
```

[![터미널 · CI 출력](https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)](https://x-cmd.com/draw/explore/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)

`title=` 은 제목 막대를 바꾼다(없으면 명령을 쓴다). `rows=12` 는 창을 열두 줄로 줄인다.

## 한계

- **미니 셸이 하는 일은 적다**. `help` / `echo` / `clear` / `draw …`. 진짜 출력이 필요하면 명령이 실제로 찍은 글을 `out=` 으로 넘긴다.
- **`rows=` 는 자른다.** 넘치는 부분은 아래에서 잘린다. 화면을 다 남기려면 `rows=` 를 올리거나, 출력에서 필요한 줄만 남긴다.
- **동아시아 전각 문자는 두 열로 센다.** 줄 바꿈은 가능하면 공백에서 하고, 아니면 강제로 자른다. CJK 출력은 가지런히 남는다.
- **`out=` 은 인코딩해야 한다.** `%` 자체는 `%25`, 줄바꿈은 `%0A`, ESC 는 `%1B`. 날것의 제어 문자는 URL 을 통과하지 못한다.

## 다른 종류와 다른 점

다른 종류는 모두 **데이터**를 그린다. 터미널이 그리는 것은 **세션**이다. 통계 그림이 아니라, 명령이 돌았다는 증거다. 짝은 대화 페이지 [/draw/explore/tty](https://x-cmd.com/draw/explore/tty) 다. 왼쪽이 창, 오른쪽에서 명령과 출력을 고치고, 모양이 맞으면 이미지 URL 을 복사한다.

갤러리에도 더 있다: [/draw/demo/info](https://x-cmd.com/draw/demo/info).
