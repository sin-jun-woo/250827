// 1. React에서 상태 관리를 위한 useState 훅을 가져옵니다.
import { useState } from "react";

// 2. useInput 커스텀 훅 정의
// 이 훅은 입력(input) 필드에 대한 상태 관리 로직(값, 터치 여부, 유효성 검사)을 캡슐화합니다.
// 어떤 종류의 유효성 검사를 할지 `validateValue` 함수를 인자로 받습니다.
const useInput = (validateValue) => {
  // 3. useState를 사용하여 두 가지 상태를 관리합니다.
  // enteredValue: 사용자가 입력한 현재 값.
  const [enteredValue, setEnteredValue] = useState("");
  // isTouched: 사용자가 입력 필드에 포커스했다가 떠났는지(blur) 여부.
  // 처음부터 에러 메시지를 보여주지 않기 위해 사용됩니다.
  const [isTouched, setIsTouched] = useState(false);

  // 4. 유효성 검사 실행
  // 외부에서 주입된 validateValue 함수에 현재 입력값(enteredValue)을 넣어 유효성을 판단합니다.
  const valueIsValid = validateValue(enteredValue);
  // 5. 에러 상태 계산
  // '입력값이 유효하지 않고' && '사용자가 입력 필드를 건드린 적이 있을 때'만 에러가 있는 것으로 간주합니다.
  const hasError = !valueIsValid && isTouched;

  // 6. input의 값이 변경될 때 실행될 핸들러 함수
  const valueInputChangeHandler = (event) => {
    // event.target.value (사용자의 현재 입력)로 상태를 업데이트합니다.
    setEnteredValue(event.target.value);
  };

  // 7. input에서 포커스가 해제될 때(onBlur) 실행될 핸들러 함수
  const valueInputBlurHandler = (event) => {
    // 사용자가 입력 필드를 '터치'했음을 기록합니다.
    setIsTouched(true);
  };

  // 8. 입력 상태를 초기화하는 함수 (예: 폼 제출 후)
  const reset = () => {
    setEnteredValue("");
    setIsTouched(false);
  };

  // 9. 이 훅이 관리하는 상태와 핸들러들을 객체 형태로 반환합니다.
  // 이 객체를 사용하는 컴포넌트에서는 구조 분해 할당으로 필요한 값들을 쉽게 가져다 쓸 수 있습니다.
  return {
    value: enteredValue,
    isValid: valueIsValid,
    hasError,
    valueInputChangeHandler,
    valueInputBlurHandler,
    reset,
  };
};

export default useInput;
