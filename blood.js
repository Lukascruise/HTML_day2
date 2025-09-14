// 1. 제출 버튼 요소를 선택합니다.
let submitBtn = document.getElementById("submitBtn");

// 2. 버튼 클릭 이벤트를 감지하는 리스너를 추가합니다.
submitBtn.addEventListener("click", function() {
    // 3. HTML 입력 필드의 값을 직접 가져옵니다.
    let userName = document.getElementById("name").value;
    let userAge = document.getElementById("age").value;
    
    // 4. 혈액형, 성격 특성, 기타 의견의 값을 가져옵니다.
    
    // 선택된 혈액형 라디오 버튼의 값을 가져오는 코드
    let bloodType = document.querySelector('input[name="blood_type"]:checked');
    let userBloodType = bloodType ? bloodType.value : "선택되지 않음"; // 값이 없으면 '선택되지 않음'으로 처리
    
    // 선택된 성격 특성 체크박스들의 값을 모두 가져오는 코드
    let userTraits = [];
    let traitCheckboxes = document.querySelectorAll('input[name="traits"]:checked');
    traitCheckboxes.forEach(function(checkbox) {
        userTraits.push(checkbox.value);
    });
    
    // 기타 의견 텍스트 영역의 값을 가져오는 코드
    let userComments = document.getElementById("comments").value;

    // 5. 결과를 표시할 HTML 요소를 선택합니다.
    let resultElement = document.getElementById("result");

    // 6. HTML 요소의 내용을 변경합니다.
    // template literal(템플릿 리터럴)을 사용해 변수와 텍스트를 함께 표시합니다.
    resultElement.textContent = `
        이름: ${userName}
        나이: ${userAge}세
        혈액형: ${userBloodType}
        성격 특성: ${userTraits.length > 0 ? userTraits.join(', ') : '선택되지 않음'}
        기타 의견: ${userComments}
    `;
    
    // 7. 모든 입력값을 콘솔에서도 확인합니다.
    console.log(`사용자 이름: ${userName}`);
    console.log(`사용자 나이: ${userAge}`);
    console.log(`사용자 혈액형: ${userBloodType}`);
    console.log(`선택된 성격 특성: ${userTraits}`);
    console.log(`사용자 의견: ${userComments}`);
});