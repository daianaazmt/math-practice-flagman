(() => {
 function answerGuide(question){
  const prompt=question.prompt||'';
  const answer=String(question.answer??'');
  // Only the structure of the key determines the instructions, never its values.
  if(question.format==='periodic'||question.format==='periodic-inequality'){
   return 'Введите общее решение. Формат: a < x ≤ b или (a, b], где границы могут содержать k. Запись k ∈ ℤ необязательна. Несколько частей разделяйте точкой с запятой.';
  }
  if(question.format==='intervals'){
   return 'Введите интервал, например [a, b). Квадратная скобка включает границу, круглая исключает. Несколько интервалов разделяйте точкой с запятой.';
  }
  if(question.format==='pairs'){
   return 'Запишите каждую точку как (x, y). Если точек несколько, разделяйте их точкой с запятой: (x₁, y₁); (x₂, y₂).';
  }
  if(/vertical and horizontal asymptotes/i.test(prompt)&&answer.includes(';')){
   return 'Введите значение x для вертикальной асимптоты, затем значение y для горизонтальной. Формат: x = a; y = b.';
  }
  if(question.unorderedRoots||(!question.answerVariables&&/\b(?:solve|roots|solutions)\b|решите|найдите (?:все )?корни/i.test(prompt))){
   return 'Введите решения через запятую. Если решений нет, напишите «нет решений». Следуйте условиям задания для точности и области допустимых значений.';
  }
  if(/[;,]/.test(answer)&&!(question.variables?.length)){
   return 'Введите ответы в порядке, указанном в условии. Разделяйте части точкой с запятой.';
  }
  if(question.variables?.length||question.answerVariables?.some(Boolean)){
   return 'Введите выражение с буквами из условия. Для степени используйте кнопку степени или ^, для дроби — кнопку дроби или /. Скобки помогают обозначить весь числитель и знаменатель.';
  }
  if(/(?:независим|зависим|да\s+или\s+нет|yes\s+or\s+no)/i.test(prompt)){
   return 'Введите один из вариантов ответа, указанных в условии.';
  }
  if(/сколько|сколькими|how many|enter [12] for/i.test(prompt)){
   return 'Введите одно число, без пояснений и единиц измерения.';
  }
  return 'Введите только ответ. Если нужна дробь, используйте кнопку дроби или запись вида 2/7.';
 }
 function render(question){
  const guide=document.getElementById('answerListHint');
  guide.textContent=answerGuide(question);
 }
 window.practiceAnswerGuide={render};
})();
