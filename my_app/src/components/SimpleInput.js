// 1. useState는 이제 커스텀 훅 내부에서 사용되므로 여기서는 필요 없습니다.
// 대신, 입력 관련 로직을 재사용하기 위해 만든 커스텀 훅 'useInput'을 가져옵니다.
import useInput from "../hooks/useInput";

const SimpleInput = (props) => {
  // 2. 이름(name) 입력을 위한 useInput 훅 사용
  // useInput은 객체를 반환하며, 이를 구조 분해 할당으로 받습니다.
  // 첫 번째 인자로는 유효성 검사 함수를 전달합니다: (value) => value.trim() !== "" (값이 비어있지 않아야 함)
  const {
    value: enteredName, // 현재 입력 값
    isValid: enteredNameIsValid, // 입력 값이 유효한지 여부 (boolean)
    hasError: nameInputIsInvalid, // 에러를 표시해야 하는지 여부 (touched && !isValid)
    valueInputChangeHandler: nameInputChangeHandler, // onChange 이벤트에 연결할 핸들러
    valueInputBlurHandler: nameInputBlurHandler, // onBlur 이벤트에 연결할 핸들러
    reset: resetNameInput, // 입력 상태를 초기화하는 함수
  } = useInput((value) => value.trim() !== "");

  // 3. 이메일(email) 입력을 위한 useInput 훅 사용
  // 유효성 검사 함수: (value) => value.includes("@") (값이 '@'를 포함해야 함)
  const {
    value: enteredEmail, // 현재 이메일 입력 값
    isValid: enteredEmailIsValid, // 이메일 입력 값이 유효한지 여부
    hasError: enteredEmailIsInvalid, // 이메일 에러를 표시해야 하는지 여부
    valueInputChangeHandler: emailInputChangeHandler, // 이메일 input의 onChange 핸들러
    valueInputBlurHandler: emailInputBlurHandler, // 이메일 input의 onBlur 핸들러
    reset: resetEmailInput, // 이메일 입력 상태를 초기화하는 함수
  } = useInput((value) => value.includes("@"));

  // 4. 폼 전체의 유효성 상태를 관리하는 변수
  let formIsValid = false;

  // 이름과 이메일이 모두 유효할 때만 폼 전체가 유효하다고 판단합니다.
  if (enteredNameIsValid && enteredEmailIsValid) {
    formIsValid = true;
  }

  // 5. 폼 제출 시 호출될 핸들러 함수
  const formSubmissionHandler = (event) => {
    // 폼 제출 시 페이지가 새로고침되는 기본 동작을 막습니다.
    event.preventDefault();

    // 폼이 유효하지 않으면 아무것도 하지 않고 함수를 종료합니다.
    // (버튼이 disabled 상태이므로 사실상 이 코드는 실행될 일이 거의 없지만, 안전장치 역할을 합니다.)
    if (!enteredNameIsValid) {
      return;
    }

    // 유효성 검사를 통과한 경우, 입력된 값을 콘솔에 출력합니다.
    console.log(enteredName);

    // 폼 제출 후 이름 입력 필드와 상태를 초기화합니다.
    resetNameInput();
    // 폼 제출 후 이메일 입력 필드와 상태를 초기화합니다.
    resetEmailInput();
  };

  // 6. 이름 입력 필드의 CSS 클래스를 동적으로 결정합니다.
  // 에러가 있을 경우 'invalid' 클래스를 추가하여 시각적 피드백(예: 빨간 테두리)을 줍니다.
  const nameInputClasses = nameInputIsInvalid
    ? "form-control invalid"
    : "form-control";

  // 7. 이메일 입력 필드의 CSS 클래스를 동적으로 결정합니다.
  const emailInputClasses = enteredEmailIsInvalid
    ? "form-control invalid"
    : "form-control";

  return (
    // 폼 제출 이벤트를 formSubmissionHandler와 연결합니다.
    <form onSubmit={formSubmissionHandler}>
      <div className={nameInputClasses}>
        <label htmlFor="name">당신의 이름은?</label>
        <input
          type="text"
          id="name"
          onChange={nameInputChangeHandler}
          onBlur={nameInputBlurHandler} // 포커스를 잃었을 때 'touched' 상태를 true로 만듭니다.
          value={enteredName} // input의 값을 useInput에서 온 상태와 동기화 (제어 컴포넌트)
        />
        {/* nameInputIsInvalid가 true일 때만 에러 메시지를 화면에 렌더링합니다. */}
        {nameInputIsInvalid && (
          <p className="error-text">이름은 빈 값일 수 없습니다.</p>
        )}
      </div>
      <div className={emailInputClasses}>
        <label htmlFor="email">당신의 이메일은?</label>
        <input
          type="email"
          id="email"
          onChange={emailInputChangeHandler}
          onBlur={emailInputBlurHandler}
          value={enteredEmail}
        />
        {/* enteredEmailIsInvalid가 true일 때만 에러 메시지를 화면에 렌더링합니다. */}
        {enteredEmailIsInvalid && (
          <p className="error-text">유효한 이메일을 입력해주세요.</p>
        )}
      </div>
      <div className="form-actions">
        {/* formIsValid가 false이면 버튼을 비활성화하여 제출을 막습니다. */}
        <button disabled={!formIsValid}>제출하기</button>
      </div>
    </form>
  );
};

export default SimpleInput;
