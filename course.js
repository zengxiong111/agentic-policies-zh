'use strict';

(() => {
  const pixelX = document.getElementById('projection-u');
  const pixelY = document.getElementById('projection-v');
  const depth = document.getElementById('projection-depth');
  const projection = document.getElementById('projection-result');

  const formatPoint = point => '(' + point.map(axis => axis.toFixed(3)).join(', ') + ') m';

  function renderProjection() {
    if (![pixelX, pixelY, depth].every(field => field.validity.valid)) {
      projection.textContent = '请输入图像内的整数像素坐标，以及 0.01–10 m 的光轴深度。';
      return;
    }
    const z = depth.valueAsNumber;
    const x = (pixelX.valueAsNumber - 320) * z / 500;
    const y = (pixelY.valueAsNumber - 240) * z / 500;
    projection.textContent = [
      '相机坐标  ' + formatPoint([x, y, z]),
      '基座坐标  ' + formatPoint([x + 0.20, y, z + 0.10]),
    ].join('\n');
  }

  for (const input of [pixelX, pixelY, depth]) {
    input.addEventListener('input', renderProjection);
  }
  renderProjection();

  const turn = document.getElementById('sft-turn');
  const history = document.getElementById('sft-history');
  const target = document.getElementById('sft-target');
  const episode = [
    { action: 'look()', feedback: 'image_01，目标可见' },
    { action: 'measure("target")', feedback: '目标基座坐标 (0.25, 0.00, 0.40) m' },
    { action: 'goto([0.25, 0.00, 0.40])', feedback: '末端已到达目标' },
  ];

  function renderSftSample() {
    const index = turn.selectedIndex;
    const messages = [
      'system     可用工具为 look、measure 和 goto。',
      'user       将末端移动到目标位置。',
    ];
    for (const previous of episode.slice(0, index)) {
      messages.push('assistant  ' + previous.action, 'tool       ' + previous.feedback);
    }
    history.textContent = messages.join('\n');
    target.textContent = 'assistant  ' + episode[index].action;
  }

  turn.addEventListener('change', renderSftSample);
  renderSftSample();

  const group = document.getElementById('grpo-rewards');
  const rewardInputs = [...group.querySelectorAll('input')];
  const groupResult = document.getElementById('grpo-result');

  function renderGroup() {
    const rewards = rewardInputs.map(input => Number(input.checked));
    const mean = rewards.reduce((sum, reward) => sum + reward, 0) / rewards.length;
    const variance = rewards.reduce((sum, reward) => sum + (reward - mean) ** 2, 0) / rewards.length;
    const deviation = Math.sqrt(variance);
    const advantages = rewards.map(reward => ((reward - mean) / (deviation + 1e-8)).toFixed(2));
    groupResult.textContent = [
      '奖励          [' + rewards.join(', ') + ']',
      '平均奖励      ' + mean.toFixed(2),
      '总体标准差    ' + deviation.toFixed(2),
      '组内相对优势  [' + advantages.join(', ') + ']',
    ].join('\n');
  }

  group.addEventListener('change', renderGroup);
  renderGroup();
})();
