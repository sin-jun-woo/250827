import { useRef, useState } from "react";

const SimpleInput = (props) => {
  // 1. useRef: DOM 요소에 직접 접근하기 위해 사용합니다. 여기서는 input 요소에 연결됩니다.
  // 이 코드에서는 주로 state를 사용하므로, ref는 값을 읽는 데 직접적으로 사용되지는 않습니다.
  const nameInputRef = useRef();

  // 2. useState: 컴포넌트의 상태를 관리합니다.
  // enteredName: 사용자가 입력한 값을 저장하는 상태. 초기값을 공백(" ")으로 설정했습니다.
  const [enteredName, setEnteredName] = useState(" ");
  // enteredNameIsValid: 입력값이 유효한지(비어있지 않은지) 여부를 저장하는 상태.
  const [enteredNameIsValid, setEnteredNameIsValid] = useState(false);
  // enteredNameIsTouched: 사용자가 입력 필드를 한번이라도 건드렸는지(focus했다가 떠났는지 등) 여부를 저장하는 상태.
  // 처음부터 에러 메시지를 보여주지 않기 위해 사용됩니다.
  const [enteredNameIsTouched, setEnteredNameIsTouched] = useState(false);

  // 3. 입력값이 변경될 때마다 호출되는 핸들러 함수
  const nameInputChangeHandler = (event) => {
    // 입력된 현재 값으로 enteredName 상태를 업데이트합니다.
    setEnteredName(event.target.value);
    // 사용자가 입력을 시작했으므로 'touched' 상태를 true로 변경합니다.
    setEnteredNameIsTouched(true);
    // 입력값의 앞뒤 공백을 제거했을 때 빈 문자열이 아니면 유효하다고 판단합니다.
    if (event.target.value.trim() !== "") {
      setEnteredNameIsValid(true);
    } else {
      setEnteredNameIsValid(false);
    }
  };

  // 4. 입력 필드에서 포커스가 벗어났을 때(onBlur) 호출되는 핸들러 함수
  const nameInputBlurHandler = (event) => {
    console.log("event onBlur!");
    // 사용자가 입력 필드를 떠났으므로 'touched' 상태를 true로 설정합니다.
    setEnteredNameIsTouched(true);
    // 입력값이 비어있다면 유효하지 않다고 상태를 설정합니다.
    if (enteredName.trim() === "") {
      setEnteredNameIsValid(false);
      return;
    }
  };

  // 5. 폼이 제출될 때 호출되는 핸들러 함수
  const formSubmitHandler = (event) => {
    // 폼 제출 시 페이지가 새로고침되는 기본 동작을 막습니다.
    event.preventDefault();
    console.log("enteredName", enteredName);

    // 제출 시점에도 사용자가 입력 필드를 건드린 것으로 간주합니다.
    setEnteredNameIsTouched(true);

    // 제출 시점에 입력값이 유효한지 다시 한번 검사합니다.
    // 만약 입력값이 비어있다면,
    if (enteredName.trim() === "") {
      console.log("submit fail");
      // 유효하지 않음 상태로 만들고 함수 실행을 중단합니다.
      setEnteredNameIsValid(false);
      return;
    }

    // 유효성 검사를 통과했다면,
    setEnteredNameIsValid(true);
    // 폼 제출 후 입력 필드를 다시 초기값(공백)으로 리셋합니다.
    setEnteredName(" ");
  };

  // 6. 에러 메시지를 보여줄지 여부를 결정하는 변수
  // '입력값이 유효하지 않고' && '사용자가 입력 필드를 건드린 적이 있을 때'만 true가 됩니다.
  const nameInputIsInValid = !enteredNameIsValid && enteredNameIsTouched;

  // 7. nameInputIsInValid 값에 따라 input 필드에 적용할 CSS 클래스를 동적으로 결정합니다.
  // 유효하지 않을 경우 'invalid' 클래스를 추가하여 시각적인 피드백(예: 빨간색 테두리)을 줍니다.
  const nameInputClasses = nameInputIsInValid
    ? "form-control invalid"
    : "form-control";

  return (
    // 폼 제출 이벤트를 formSubmitHandler와 연결합니다.
    <form onSubmit={formSubmitHandler}>
      {/* 위에서 동적으로 결정된 CSS 클래스를 div에 적용합니다. */}
      <div className={nameInputClasses}>
        <label htmlFor="name">당신의 이름은?</label>
        <input
          type="text"
          id="name"
          ref={nameInputRef} // ref를 input 요소에 연결
          value={enteredName} // input의 값을 enteredName 상태와 동기화 (제어 컴포넌트)
          onChange={nameInputChangeHandler} // 값이 변경될 때마다 핸들러 호출
          onBlur={nameInputBlurHandler} // 포커스를 잃을 때마다 핸들러 호출
        />
        {/* nameInputIsInValid가 true일 때만 에러 메시지를 화면에 렌더링합니다. */}
        {nameInputIsInValid && (
          <p className="error-text">이름값은 빈 값이 아니어야 합니다.</p>
        )}
      </div>
      <div className="form-actions">
        <button>제출하기</button>
      </div>
    </form>
  );
};

export default SimpleInput;
