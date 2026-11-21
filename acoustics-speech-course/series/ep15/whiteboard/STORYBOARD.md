# VAD 手绘短版分镜

真实语音驱动。动效基线：注册表 whiteboard-ink 的测量描线契约与 svg-path-draw、spring-pop-entrance；原创角色几何，克制切换。

## Frame 1

status: built
src: compositions/gate.html
start: 0
duration: 27.72
question: VAD 到底管什么？
motion: svg-path-draw，按真实语音 cue 切换机制画面

你刚说完一句话，语音助手却把你的第一个字吃掉了。

有时候你只是停下来想一想，它又急着抢答。

语音系统门口，需要一个判断什么时候有人说话的门卫。

这个门卫叫 VAD，也就是语音活动检测。

它判断有没有语音；至于说了什么，是语音识别的工作。

## Frame 2

status: built
src: compositions/loud.html
start: 27.84
duration: 33.576
question: 为什么不能只看响度？
motion: svg-path-draw，按真实语音 cue 切换机制画面

如果门卫只认声音大小，风扇一响，它就把门打开了。

你轻轻说一句话，反而可能被挡在门外。

所以，大声不等于人声，小声也不等于没人说话。

简单方法会看能量、频谱这些线索。

学习型模型则从训练样本中学习语音的声学特征。

它们都可能误判，并没有一双永远正确的耳朵。

## Frame 3

status: built
src: compositions/frames.html
start: 61.536
duration: 33.72
question: 连续声音怎样变成判断？
motion: svg-path-draw，按真实语音 cue 切换机制画面

门卫不会等一整句话结束才检查。

系统把连续声音切成一小格一小格，逐段判断。

比如，每格二十毫秒。这是示例，实际长度取决于算法。

有的算法直接回答是或不是，有的给出语音分数。

分数高，可以理解成模型觉得这一段更像语音。

但一格像语音，不代表整句话已经开始或结束。

## Frame 4

status: built
src: compositions/start.html
start: 95.376
duration: 38.376
question: 怎样保护一句话的开头？
motion: svg-path-draw，按真实语音 cue 切换机制画面

如果每一格都直接控制门，分数一抖，门就反复开关。

一种办法是，开门用高一点的门槛，保持开门用低一点的门槛。

也可以要求连续几格满足条件，再确认有人开口。

可是，等确认的时候，开头几个音已经过去了。

所以系统会保留一小段最近的录音，开门后把开头补回来。

这叫前置缓冲，像门口一直循环录着的小回放带。

## Frame 5

status: built
src: compositions/end.html
start: 133.872
duration: 35.304
question: 什么时候才该关门？
motion: svg-path-draw，按真实语音 cue 切换机制画面

你说，帮我订一张，然后停下来想目的地。

没有语音的这一小段，并不一定代表你已经说完。

系统通常会等一会儿；你接着说，就继续保留这一段。

只有持续没有语音，才把它作为结束的一个依据。

比如等待六百毫秒，只是示例，并不是通用的正确答案。

等得短，回应快却容易打断；等得长，更完整却显得迟钝。

## Frame 6

status: built
src: compositions/balance.html
start: 169.296
duration: 38.664
question: 怎样判断 VAD 好不好？
motion: svg-path-draw，按真实语音 cue 切换机制画面

门卫太宽松，会把噪声放进去，这叫误检。

太严格，又会把轻声和开头挡出去，这叫漏检。

要拿实际环境里的录音，检查漏字、误触发和结束延迟。

还有，电视里的人声也可能被检测到；VAD 不负责确认是不是你。

记住：它判断有没有语音，起止策略负责把语音连成完整片段。

一个好门卫，既不乱开门，也不把你的一句话夹断。
