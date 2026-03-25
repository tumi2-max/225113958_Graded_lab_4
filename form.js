
const compareBtn   = document.getElementById('compare-btn');
const clearBtn     = document.getElementById('clear-btn');
const expectedTA   = document.getElementById('expected');
const actualTA     = document.getElementById('actual');
const diffList     = document.getElementById('differences');
const resultHeader = document.getElementById('result-header');

compareBtn.addEventListener('click', function () {
  
  diffList.innerHTML       = '';
  diffList.className       = '';
  resultHeader.textContent = '';
  resultHeader.className   = '';

  const expectedText = expectedTA.value;
  const actualText   = actualTA.value;


  if (expectedText.trim() === '' && actualText.trim() === '') {
    resultHeader.textContent = 'Please enter text in both areas before comparing.';
    resultHeader.className   = 'change';
    return;
  }

  const expectedLines = expectedText.split('\n');
  const actualLines   = actualText.split('\n');

  let hasDifferences = false;

  
  const minLen = Math.min(expectedLines.length, actualLines.length);
  for (let i = 0; i < minLen; i++) {
    if (expectedLines[i] !== actualLines[i]) {
      hasDifferences = true;
      const li = document.createElement('li');
      li.textContent = `Line ${i + 1}:\n  < ${expectedLines[i]}\n  > ${actualLines[i]}`;
      diffList.appendChild(li);
    }
  }

  
  if (expectedLines.length !== actualLines.length) {
    hasDifferences = true;
    const li = document.createElement('li');
    li.textContent = `Lengths differ: < ${expectedLines.length}, > ${actualLines.length}`;
    diffList.appendChild(li);
  }

  if (hasDifferences) {
    diffList.className       = 'change';
    resultHeader.textContent = 'Texts are different';
    resultHeader.className   = 'change';
  } else {
    diffList.className = 'nochange';
    const li = document.createElement('li');
    li.textContent = 'No differences found';
    diffList.appendChild(li);
  }
});

clearBtn.addEventListener('click', function () {
  expectedTA.value         = '';
  actualTA.value           = '';
  diffList.innerHTML       = '';
  diffList.className       = '';
  resultHeader.textContent = '';
  resultHeader.className   = '';
});