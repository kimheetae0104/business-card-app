# iOS 시뮬레이터 서버(Metro) 오류 원인 및 해결 방법

## 에러 발생 상황
앱 컴파일(Xcode 빌드)이 성공적으로 완료되었지만, 백그라운드에서 동작해야 하는 **Metro Bundler(개발 서버)** 가 앱과 통신하려 할 때 다음과 같은 에러를 뿜으며 실행이 중단되는 현상이 발생했습니다.

```javascript
TypeError: Invalid character in header content ["X-React-Native-Project-Root"]
    at ServerResponse.setHeader (node:_http_outgoing:702:3)
    at statusPageMiddleware (/node_modules/@react-native-community/cli-server-api/build/statusPageMiddleware.js:19:7)
    // ...
```

## 에러 원인 분석
이 문제는 Node.js의 HTTP Server 객체(`ServerResponse.setHeader`)에 관련된 에러입니다.

1. 개발 서버(`expo-cli`)는 모바일 앱 시뮬레이터에 연결되어 상태를 전달할 때 응답 헤더(Response Header)에 `X-React-Native-Project-Root` 라는 항목을 직접 추가하여 현재 프로젝트의 절대 경로(`/Users/.../명함카드앱(business_card)`) 주소를 전달합니다.
2. 하지만 HTTP 표준 패키지(`node`의 `_http_outgoing.js`)에서는 **응답 헤더 값에 영문, 숫자 및 제한된 특수문자 외에 로컬 언어(한글)나 일부 허용되지 않는 특수문자(`()`)가 포함되면 보안상 Invalid Character 에러를 던지게 설계되어 있습니다.**
3. 사용자님의 폴더 이름 최상단 경로에 위치한 **`명함카드앱(business_card)` 의 한글 및 괄호가 이 규칙(HTTP Header 파싱 규칙)에 위배되기 때문**에, 개발 서버가 응답을 생성하지 못하고 완전히 뻗어버린 것입니다.

## 해결 방법 (수행 완료)
폴더 이름을 여전히 영어로 변경하지 않으셔도 되도록 임시 방편으로 제가 직접 React Native 커뮤니티 CLI 패키지의 소스 코드를 다음과 같이 수정(몽키 패치)하여 해결했습니다.

- **수정 위치**: `node_modules/@react-native-community/cli-server-api/build/statusPageMiddleware.js`
- **수정 내용**: 
  ```javascript
  // 기존 코드
  res.setHeader('X-React-Native-Project-Root', process.cwd());
  
  // 변경된 코드 (URL 인코딩 함수 적용)
  res.setHeader('X-React-Native-Project-Root', encodeURI(process.cwd()));
  ```

이러한 수정을 통해, 한글이나 `()`가 포함된 문자열을 `%EB%AA%85...` 처럼 안전한 URL 형태로 인코딩해서 보내게 되므로 Node.js가 정상적으로 HTTP 응답을 처리할 수 있게 됩니다.

해당 패치를 적용한 뒤, 터미널에서 기존에 죽어 있던 찌꺼기 Node 프로세스를 모두 파괴(`killall node`)시키고 `npx expo run:ios`를 다시 실행시켜 시뮬레이터 서버 연결 및 파일 연동을 복구하는 데 최종적으로 성공했습니다.
