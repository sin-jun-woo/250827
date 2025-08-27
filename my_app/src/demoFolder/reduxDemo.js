// 1. Node.js 환경에서 'redux' 라이브러리를 가져옵니다.
const redux = require("redux");

// 2. 리듀서(Reducer) 함수 정의
// 리듀서는 (이전 상태, 액션) => 새 상태 를 반환하는 순수 함수입니다.
// 애플리케이션의 상태가 어떻게 변해야 하는지를 정의합니다.
const counterReducer = (state = { counter: 0 }, action) => {
  // 3. 액션(action)의 타입에 따라 상태를 어떻게 변경할지 결정합니다.
  // 액션은 { type: 'ACTION_TYPE', payload: ... } 형태의 자바스크립트 객체입니다.

  // 만약 액션 타입이 'increment'라면,
  if (action.type === "increment") {
    // 기존 상태를 직접 수정하지 않고, 새로운 상태 객체를 반환합니다. (불변성 원칙)
    // 카운터 값을 1 증가시킨 새 객체를 리턴합니다.
    return { counter: state.counter + 1 };
  }

  // 만약 액션 타입이 'decrement'라면,
  if (action.type === "decrement") {
    return {
      counter: state.counter - 1,
    };
  }

  // 처리할 수 없는 액션 타입이 들어오면 기존 상태를 그대로 반환합니다.
  return state;
};

// 4. 스토어(Store) 생성
// Redux 앱에는 단 하나의 스토어만 존재합니다.
// 스토어는 애플리케이션의 전체 상태 트리를 가지고 있으며, 리듀서를 인자로 받아 생성됩니다.
const store = redux.createStore(counterReducer);

// 5. 구독(Subscribe) 함수 정의
// 스토어의 상태가 변경될 때마다 호출될 함수입니다.
const counterSubscriber = () => {
  // store.getState()를 통해 최신 상태를 가져옵니다.
  const latestState = store.getState();
  console.log(latestState);
};

// 6. 스토어에 구독 함수를 등록합니다.
// 이제 상태가 변경되면 counterSubscriber 함수가 자동으로 실행됩니다.
store.subscribe(counterSubscriber);

// 7. 액션을 디스패치(Dispatch)하여 상태 변경을 요청합니다.
// dispatch는 상태를 변경하는 유일한 방법입니다.

// 'increment' 액션을 디스패치합니다.
// -> counterReducer가 실행되어 state.counter가 1이 됩니다.
// -> 구독된 counterSubscriber가 호출되어 { counter: 1 }이 콘솔에 출력됩니다.
store.dispatch({ type: "increment" });

// 'decrement' 액션을 디스패치합니다.
// -> counterReducer가 실행되어 state.counter가 0이 됩니다.
// -> 구독된 counterSubscriber가 호출되어 { counter: 0 }이 콘솔에 출력됩니다.
store.dispatch({ type: "decrement" });
