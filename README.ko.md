# TextNib 예제

[English](README.md) · [일기 질문 API 체험하기](https://textnib.com/ko/catalog/journal?utm_source=github&utm_medium=referral&utm_campaign=tn_developers_ko&utm_content=catalog_a)

## 키 없이 성경 한 구절을 JSON으로 받기

```sh
curl -fsS 'https://api.textnib.com/examples/scripture?language=en&book_id=JHN&chapter=3&verse=16'
```

World English Bible에서 가져온 저장 예제입니다. `data[0]`의 본문과 `credits[0]`의 출처를 함께 표시하세요. 브라우저에서도 다음 예제를 바로 열 수 있습니다.

[영어 요한복음 3장 16절](https://api.textnib.com/examples/scripture?language=en&book_id=JHN&chapter=3&verse=16) · [무작위 명언 두 개](https://api.textnib.com/examples/quote?language=en&mode=random&count=2) · [인도네시아어 요한복음 3장 16절](https://api.textnib.com/examples/scripture?language=id&book_id=JHN&chapter=3&verse=16)

**다른 장절이나 특정 저자의 명언이 필요한가요?** [무료 API 키를 발급받고](https://textnib.com/ko/signup?utm_source=github&utm_medium=referral&utm_campaign=tn_developers_ko) 서버에서 `POST https://api.textnib.com/v1/content`를 호출하세요. 개인 프로젝트는 카드 없이 월 1,000회, 시간당 30회까지 무료입니다.

Node.js가 있다면 저장소를 내려받지 않고도 `npx --yes @textnib/sdk@0.9.0 sample scripture --lang id`로 인도네시아어 구절을 확인할 수 있습니다. 이 예제 폴더에서는 `node tutorials/readings.mjs web`으로 영어 구절 두 개를, `node tutorials/readings.mjs author`로 두 저자의 명언을 출처와 함께 받습니다. [JSON·SDK·MCP 사용 예](tutorials/readings.md)를 확인하세요.

## 마닐라 자정에 바뀌는 오늘의 구절

내려받은 [verse.html](verse.html)에서 시간대를 고르고 오늘과 내일을 비교해 보세요. 이 파일은 영어 구절 세 개를 돌아가며 표시합니다. [HTML·React 예제](tutorials/midnight.md)를 바로 붙여 넣거나 [개인용 무료 위젯](https://textnib.com/ko/widgets?kind=scripture&lang=en&theme=paper&day=0&tz=Asia%2FManila&utm_source=github&utm_medium=referral&utm_campaign=tn_developers_ko&utm_content=widget_a)을 발행하세요. 서버 없이 선택한 시간대의 자정마다 바뀝니다. 사이트에서 저장한 정적 HTML은 카드 한 장으로 고정됩니다.

## 다른 오프라인 예제

[예제 ZIP](https://github.com/wonseok0403/textnib-examples/archive/refs/heads/main.zip)을 내려받아 압축을 풀고 **`index.html`을 열어 보세요.** 설치나 가입, API 키 없이 브라우저에서 세 가지 예제를 실행할 수 있어요.

![질문을 고르고 기기에 한 줄을 저장하는 일기 예제](assets/journal-preview-ko.jpg)

| 예제 | 해 볼 일 |
| --- | --- |
| 일기 | **다른 질문**을 누르고 한 줄을 쓴 다음 **저장하기**를 눌러 보세요. 같은 날짜·언어·질문으로 돌아오면 저장한 글을 볼 수 있습니다. **삭제**로 지울 수 있어요. |
| 명언 | 다음 문장을 읽고 **출처와 함께 복사**를 눌러 보세요. 브라우저가 복사를 막으면 선택된 내용을 직접 복사하세요. |
| 데일리 위젯 | 오늘·내일·모레의 질문과 두 가지 테마를 비교하세요. 복사한 코드에는 미리보기 날짜가 고정되지 않아요. |

머리글에서 한국어와 영어를 바꿀 수 있어요. 이 예제에는 언어마다 일기 질문 3개와 명언 3개가 들어 있어요. [웹 체험](https://textnib.com/ko/catalog/journal?utm_source=github&utm_medium=referral&utm_campaign=tn_developers_ko&utm_content=catalog_a)에서는 일기 질문 예시 5개를 볼 수 있어요.

## 위젯 붙이기

위젯을 넣을 페이지와 같은 폴더에 `embed.html`을 두고 아래 코드를 넣으세요. 언어마다 세 질문이 순서대로 반복되며 방문자 기기의 자정에 바뀌어요. 탭으로 돌아올 때도 오늘 날짜를 다시 확인해요.

```html
<iframe src="embed.html?lang=ko&amp;theme=paper" title="매일의 질문"
  width="100%" height="320" sandbox="allow-scripts" style="border:0"></iframe>
```

직접 일정을 편성하려면 [TextNib 위젯 만들기](https://textnib.com/ko/widgets?utm_source=github&utm_medium=referral&utm_campaign=tn_developers_ko&utm_content=widget_a)를 사용하세요.

## 개발 연동

영문 실습은 [Node.js](tutorials/node.md), [Python](tutorials/python.md), [MCP](tutorials/mcp.md) 순서로 준비했어요. 각 예제는 독립적으로 실행할 수 있어요. SDK 설치 후 명령에 `--ko`를 붙이면 한국어 질문을 읽어요. Node.js와 Python 예제에서 `--live`를 지정해야 서버에 요청하며 서버용 키와 호출 한도가 필요합니다. 일기 본문은 전송하지 않아요. Node.js 20 이상에서 `npm test`로 기본 동작을 확인할 수 있어요.

## 기록과 이용 범위

예제에는 방문 분석이 없습니다. 쓰고 있는 글은 현재 페이지에만 보관하며 **저장하기**를 눌렀을 때만 기기의 브라우저에 저장합니다. 브라우저 저장소는 암호화되지 않고 삭제될 수 있어요. 로컬 파일이나 비공개 모드에서 저장할 수 없는 경우도 있어요. 공용 기기에서는 실제 일기 대신 예시 문장을 써 보세요.

포함된 자료는 평가용입니다. 명언은 저자와 출처를 유지해 주세요. 콘텐츠, 상표, 이미지의 재배포 권한은 이 예제에 포함되지 않습니다. 상업 서비스에 적용하기 전에 [이용 정책](https://textnib.com/ko/usage)과 [요금제](https://textnib.com/ko/pricing)를 확인하세요.
