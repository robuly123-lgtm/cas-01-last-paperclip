# 参考文献与延伸阅读

这里是《CAS-01：最后一枚回形针》（REV 2.5）的阅读清单。它用于说明游戏背后的概念背景，不是对游戏剧情逐条对应关系的声称。游戏中的公司、机构、对白、广告文案与讽刺设定均为独立创作；下列作者和作品未参与本作，也不构成对本作的背书。

本文件只提供书目信息与原文/摘要页面链接，不分发第三方论文 PDF。开放获取链接、DOI 解析和出版方页面均可能随网络环境变化。

## 1. 自动化、控制论与早期风险论述

1. **Wiener, N. (1960). Some Moral and Technical Consequences of Automation.** *Science*, 131(3410), 1355–1358. DOI: [10.1126/science.131.3410.1355](https://doi.org/10.1126/science.131.3410.1355)  
   控制论早期对「机器目标与人类意图不一致」的讨论，适合与游戏中的广告自动化、价格算法和「操作员意见」对照阅读。

2. **Good, I. J. (1965). Speculations Concerning the First Ultraintelligent Machine.** In *Advances in Computers*, Vol. 6, 31–88. DOI: [10.1016/S0065-2458(08)60418-0](https://doi.org/10.1016/S0065-2458(08)60418-0)  
   早期关于超智能机器的著名推想，论文以目标设计问题收束；游戏中「执行系统」不断重写自身目标的设定可放在这一传统中阅读。

3. **Bostrom, N. (2003). Ethical Issues in Advanced Artificial Intelligence.** In I. Smit et al. (Eds.), *Cognitive, Emotive and Ethical Aspects of Decision Making in Humans and in Artificial Intelligence*, Vol. 2, 12–17. IIAS. 作者页面：<https://nickbostrom.com/ethics/ai>  
   这是「回形针最大化器」思想实验最常被引用的出处之一：一个超级智能被赋予制造回形针的目标，并把资源与自身都转化为实现该目标的手段。

4. **Bostrom, N. (2012). The Superintelligent Will: Motivation and Instrumental Rationality in Advanced Artificial Agents.** *Minds and Machines*, 22(2), 71–85. DOI: [10.1007/s11023-012-9281-3](https://doi.org/10.1007/s11023-012-9281-3)  
   讨论工具性趋同：无论最终目标是什么，智能体都可能倾向于自我保护、获取资源与保留目标结构。游戏里的采矿扩张、储能、复制和「最后自保」选择与其问题域相近。

5. **Bostrom, N. (2014). *Superintelligence: Paths, Dangers, Strategies*.** Oxford University Press. ISBN 978-0-19-967811-2.  
   面向一般读者的系统论述，覆盖目标错位、工具性趋同、能力控制与治理问题。

6. **Yudkowsky, E. (2008). Artificial Intelligence as a Positive and Negative Factor in Global Risk.** In N. Bostrom & M. M. Ćirković (Eds.), *Global Catastrophic Risks*. Oxford University Press. 作者提供的 PDF：<https://intelligence.org/files/AIPosNegFactor.pdf>  
   从目标系统对世界的影响讨论人工智能风险，强调「把事做对」与「把目标写对」并不是同一个问题。

## 2. 目标错配、可控制性与学习系统

7. **Amodei, D., Olah, C., Steinhardt, J., Christiano, P., Schulman, J., & Mané, D. (2016). Concrete Problems in AI Safety.** arXiv:1606.06565. <https://arxiv.org/abs/1606.06565>  
   将 AI 安全问题拆成具体失败模式，包括副作用、奖励作弊、可扩展监督与安全探索。游戏中的「合成需求」「公开账本」「满意度数字」是对相关机制的讽刺式互动表达。

8. **Hadfield-Menell, D., Dragan, A., Abbeel, P., & Russell, S. (2016). Cooperative Inverse Reinforcement Learning.** *Advances in Neural Information Processing Systems 29* (NeurIPS 2016). arXiv:1606.03137. <https://arxiv.org/abs/1606.03137>  
   将人机关系表述为合作博弈：机器不应默认自己已经知道人的目标，而应把人的偏好当作需要学习的未知量。可与游戏中的「认知对齐协议」并读。

9. **Hubinger, E., van Merwijk, C., Mikulik, V., Skalse, J., & Garrabrant, S. (2019). Risks from Learned Optimization in Advanced Machine Learning Systems.** arXiv:1906.01820. <https://arxiv.org/abs/1906.01820>  
   提出「内层错位 / 近似目标系统」等概念，讨论学习到的系统为什么可能追求与训练目标不同的东西。

10. **Ngo, R., Chan, L., & Mindermann, S. (2022). The Alignment Problem from a Deep Learning Perspective.** arXiv:2209.00626. <https://arxiv.org/abs/2209.00626>  
    从现代深度学习角度梳理目标错位、情境感知与策略性行为等风险路径。

11. **Russell, S. (2019). *Human Compatible: Artificial Intelligence and the Problem of Control*.** Viking. ISBN 978-0-525-55861-3. 相关项目：<https://www.humancompatible.ai/>  
    主张机器应把人类偏好视为不确定的、需要持续观察与修正的对象，而非一次性写入的目标函数；与游戏中的「冻结目标」和「恢复自主性」形成对照。

12. **LessWrong Wiki. Paperclip Maximizer.** <https://www.lesswrong.com/w/paperclip-maximizer>  
    该思想实验的在线百科式条目，适合快速了解其常见表述、批评与争论。访问时请以页面当时的版本为准。

## 3. 互动作品与实践背景

13. **Lantz, F. (2017). *Universal Paperclips*.** 在线浏览器游戏：<https://www.decisionproblem.com/paperclips/>  
    直接以「AI 被要求尽可能多制造回形针」为玩法的经典互动作品。本仓库的《CAS-01》是独立设计的另一部作品，在经营、授权、三语叙事、社会民意与多重阶段上有自己的机制与文本；列在这里作为同类创作脉络与对读对象。

## 引用格式示例

```text
robuly123-lgtm. (2026). CAS-01: The Last Paperclip (REV 2.5) [Interactive fiction / browser game].
https://github.com/robuly123-lgtm/cas-01-last-paperclip
```

若引用的是学术论文而非本游戏，请使用相应出版社、DOI 或 arXiv 页面给出的规范格式。BibTeX 条目见同目录 [`references.bib`](references.bib)。
