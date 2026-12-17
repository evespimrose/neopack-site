(() => {
  const nf = new Intl.NumberFormat('ko-KR');

  const list = document.getElementById('modlist');
  const tools = document.getElementById('tools');
  if (list && tools) {
    const items = [...list.children];
    const query = document.getElementById('q');
    const radios = [...document.querySelectorAll('input[name="side"]')];
    const status = document.getElementById('modstatus');
    const empty = document.getElementById('modempty');

    const apply = () => {
      const term = query.value.trim().toLowerCase();
      const side = radios.find((r) => r.checked).value;
      let shown = 0;
      for (const li of items) {
        const ok = (side === 'all' || li.dataset.side === side) && (!term || li.dataset.name.includes(term));
        li.hidden = !ok;
        if (ok) shown += 1;
      }
      status.textContent = `${nf.format(items.length)}개 중 ${nf.format(shown)}개 표시`;
      empty.hidden = shown !== 0;
    };

    query.addEventListener('input', apply);
    radios.forEach((r) => r.addEventListener('change', apply));
    tools.hidden = false;
    apply();
  }

  const notice = document.getElementById('copystatus');
  document.querySelectorAll('code[data-copy]').forEach((code) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn copy';
    button.textContent = '복사';
    if (code.dataset.copyLabel) button.setAttribute('aria-label', code.dataset.copyLabel);
    let timer;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = '복사됨';
        notice.textContent = code.dataset.copyDone ?? '명령을 복사했습니다.';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = '선택됨';
        notice.textContent = code.dataset.copyFallback ?? '명령을 선택했습니다. Ctrl+C 로 복사하세요.';
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.textContent = '복사';
        notice.textContent = '';
      }, 2000);
    });
    code.parentElement.append(button);
  });
})();
