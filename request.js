// Only the public address and fixed request wording are copied. No account
// data is requested, collected here, or passed to the clipboard.
const copy = document.querySelector('[data-copy]')
const status = document.querySelector('[role=status]')
if (copy && navigator.clipboard?.writeText) {
  copy.hidden = false
  copy.addEventListener('click',async () => {
    const wording = Array.from(document.querySelectorAll('.request div'),row =>
      row.querySelector('dt').innerText + ' ' + row.querySelector('dd').innerText
    ).join('\n\n')
    try {
      await navigator.clipboard.writeText(wording)
      status.textContent = '복사했어요. 메일 앱에 붙여넣고 내용을 확인한 뒤 직접 보내세요.'
    } catch {
      status.textContent = '위 내용을 길게 눌러 필요한 부분을 직접 복사해 주세요.'
    }
  })
}
