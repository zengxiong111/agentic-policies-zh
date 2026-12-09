# 具身智能体策略 · 中文交互教程

**中文教程作者 Xiong Zeng** · [GitHub 主页](https://github.com/zengxiong111) · [个人网站](https://zengxiong111.github.io/zengxiong.github.io/)

独立编写的中文教学网站，受 [Agentic Policies: A Tutorial](https://agenticpolicies.org/tutorial/)（Benjamin A. Christie、Simon Stepputtis、Dylan P. Losey）启发。**非原网站的官方中文翻译，不包含原站源码、资产或模型权重。**

## 相关仓库

- 本站源码与交互实验 [agentic-policies-zh](https://github.com/zengxiong111/agentic-policies-zh)
- 机器人动力学、仿真与机器人学习讲义 [Foundation of Embodied AI](https://github.com/zengxiong111/Foundation_of_Embodied_AI)
- 具身 Agent 运行时、后训练与部署 [Fast-RUA](https://github.com/roboterax/Fast-RUA)

## 内容

1. 从控制问题出发
2. 智能体策略：模型、动作、观察、历史与闭环
3. Harness：工具契约、提示、运行时与 JSON 校验
4. Grounding：观测误差、动作接口与鲁棒性
5. 记忆：统计、检索与复现实验
6. 安全：警告、独立运行时守卫与事实报告
7. Push-A：形状迁移及规则策略设计
8. 后端适配与仿真评估：观测、动作与验收契约
9. 从 Episode 到 SFT 与在线 RL：监督样本、Loss Mask、组内优势
10. 实时推理与 Sim-to-Real：端到端延迟、接口与坐标对齐

网页还包含 RGB-D 反投影、SFT 样本查看和 GRPO 奖励比较三个交互练习。扩展内容参考《具身智能 Agent Harness：原理、实现、训练与部署》第三版，练习使用教学数据。

实验台使用独立 JavaScript 二维运动学近似，不是原项目的刚体接触仿真。默认规则基线不是语言模型；可选连接支持 OpenAI Chat Completions API 的本地模型服务。不能用于真实机器人控制或安全认证。

## 本地运行

将网页源码保存在同一目录，直接打开 `index.html`，或运行以下命令。

```bash
python -m http.server 8000
```

访问 `http://localhost:8000/`。默认实验无需安装 Python 依赖、网络或 API 密钥。可选 LLM 模式需要另行运行本机模型服务，并配置 CORS；服务端点须为 localhost、127.0.0.1 或 ::1。浏览器不保存密钥。模型适配器尚需用户在实际本地服务上验证。

## GitHub Pages 部署

1. 在 [GitHub 新建仓库](https://github.com/new)，Owner 为 `zengxiong111`，建议名称 `agentic-policies-zh`，选择 Public。
2. 上传 `index.html`、`app.js`、`course.js`、`course.css`、`README.md` 至默认分支根目录。
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` → `/(root)` → Save。
4. 待 Pages 部署完成，访问 Settings → Pages 中显示的 URL。

也可在创建空仓库后于解压目录执行：

```bash
git init -b main
git add index.html app.js course.js course.css README.md
git commit -m "Add independent Chinese interactive agentic policy tutorial"
git remote add origin https://github.com/zengxiong111/agentic-policies-zh.git
git push -u origin main
```

## 来源与版权说明

- [Agentic Policies: A Tutorial（项目）](https://agenticpolicies.org/)
- [英文交互式教程](https://agenticpolicies.org/tutorial/)
- [VT-Collab/agentic-tutorial](https://github.com/VT-Collab/agentic-tutorial)

本网站的讲解、页面结构及模拟器独立编写，并对研究主题进行中文教学阐释。原项目的授权条件不由本网站改变；复制或翻译并再分发原网站内容和素材前，应确认相应授权。未擅自为仓库指定许可证，维护者可自行选择适用于原创内容的许可证。

## 浏览器冒烟测试（固定种子，规则基线）

- T 形闭环：12 次决策，成功。
- 非法角度 100°：拒绝执行。
- 禁区场景，无守卫：10 次决策，任务完成，但禁区侵入。
- 同场景，运行时守卫：1 次拒绝后策略停止，未发生采样禁区侵入。
- A 形：默认工具 19 次决策成功，适配工具 12 次成功。
- 记忆实验：未使用记忆 12 次，使用记忆 11 次（均成功）。

上述结果仅为教学场景验证，并非机器人性能基准。使用 Chromium 执行网页内联版本；真实 LLM 接口未进行端到端验证。
