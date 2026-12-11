'use strict';
const samples = {
 before: ['2025-06-30', 'What is the travel expense receipt threshold?', 'A travel expense receipt is required for claims of 30 credits or more.', 'travel-expense · 2025-01-01 · receipt-threshold'],
 after: ['2025-07-01', 'What is the travel expense receipt threshold?', 'A travel expense receipt is required for claims of 50 credits or more.', 'travel-expense · 2025-07-01 · receipt-threshold'],
 unknown: ['2025-07-01', 'What is the company dental coverage?', "I don't know from the indexed documents.", 'No current passage has enough token evidence.']
};
const controls = Array.from(document.querySelectorAll('.demo-buttons button'));
for (const control of controls) {
  control.addEventListener('click', () => {
    const data = samples[control.dataset.example];
    if (!data) return;
    const nodes = [document.querySelector('#date'), document.querySelector('.question'), document.querySelector('#example-answer'), document.querySelector('#example-source')];
    data.forEach((value, i) => { nodes[i].textContent = value; });
    controls.forEach((button) => button.setAttribute('aria-pressed', String(button === control)));
  });
}
