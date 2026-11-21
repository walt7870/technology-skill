#!/usr/bin/env bash
set -euo pipefail

: "${BILIUP_BIN:=biliup}"
: "${BILIUP_COOKIE_FILE:?Set BILIUP_COOKIE_FILE to your Bilibili cookie file path}"
UPLOAD_SLEEP_SECONDS="${UPLOAD_SLEEP_SECONDS:-90}"
LOG_DIR="${LOG_DIR:-$(pwd)/logs}"
mkdir -p "$LOG_DIR"

echo 'Uploading 27 episode(s). Publish range: 2026-08-20 10:30 -> 2026-09-03 20:30'
echo "Using BILIUP_BIN=$BILIUP_BIN"
echo "Cookie file path is set; cookie contents will not be printed."

echo 'Uploading ep00: 2026-08-20 10:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP00｜这套 Python 基础课会带你从哪里走到哪里' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕课程地图、能力边界、第一条上手路线展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP00｜这套 Python 基础课会带你从哪里走到哪里' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787193000' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep00/output/ep00-v2.mp4' 2>&1 | tee "$LOG_DIR/01-ep00.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep01: 2026-08-20 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP01｜客户名单为什么要先变成 Python 数据' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕从一行客户到一条可执行规则展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP01｜客户名单为什么要先变成 Python 数据' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787229000' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep01/output/ep01-v2.mp4' 2>&1 | tee "$LOG_DIR/02-ep01.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep02: 2026-08-21 10:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP02｜脚本明明在电脑里，Python 为什么说找不到' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕解释器入口、当前目录与脚本目录展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP02｜脚本明明在电脑里，Python 为什么说找不到' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787279400' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep02/output/ep02-v2.mp4' 2>&1 | tee "$LOG_DIR/03-ep02.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep03: 2026-08-21 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP03｜同一个 123，为什么有时能算、有时不能算' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕字段用途决定类型与转换边界展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP03｜同一个 123，为什么有时能算、有时不能算' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787315400' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep03/output/ep03-v2.mp4' 2>&1 | tee "$LOG_DIR/04-ep03.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep04: 2026-08-22 10:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP04｜一张客户表怎样在内存里站稳脚跟' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕字典表示一行，列表组织多行展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP04｜一张客户表怎样在内存里站稳脚跟' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787365800' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep04/output/ep04-v2.mp4' 2>&1 | tee "$LOG_DIR/05-ep04.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep05: 2026-08-22 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP05｜高价值、需回访、资料待补同时命中怎么办' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕条件顺序、组合规则与排他分支展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP05｜高价值、需回访、资料待补同时命中怎么办' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787401800' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep05/output/ep05-v2.mp4' 2>&1 | tee "$LOG_DIR/06-ep05.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep06: 2026-08-23 10:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP06｜一条正确规则遇到两千行数据会发生什么' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕循环变量、累计状态与批量结果展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP06｜一条正确规则遇到两千行数据会发生什么' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787452200' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep06/output/ep06-v2.mp4' 2>&1 | tee "$LOG_DIR/07-ep06.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep07: 2026-08-23 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP07｜官网、空格官网和 Web 为什么统计成三路' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕字符串清洗顺序与别名映射展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP07｜官网、空格官网和 Web 为什么统计成三路' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787488200' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep07/output/ep07-v2.mp4' 2>&1 | tee "$LOG_DIR/08-ep07.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep08: 2026-08-24 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP08｜昨天导出的日期和金额为什么一算就报错' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕数字转换、日期解析与缺失边界展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP08｜昨天导出的日期和金额为什么一算就报错' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787574600' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep08/output/ep08-v2.mp4' 2>&1 | tee "$LOG_DIR/09-ep08.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep09: 2026-08-25 10:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP09｜复制三次的检查规则，为什么会给出三个答案' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕函数把规则收回到一个可复查的地方展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP09｜复制三次的检查规则，为什么会给出三个答案' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787625000' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep09/output/ep09-v2.mp4' 2>&1 | tee "$LOG_DIR/10-ep09.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep10: 2026-08-25 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP10｜300 行脚本里，改一条规则为什么会让人害怕' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕模块按职责拆开，入口负责把它们串起来展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP10｜300 行脚本里，改一条规则为什么会让人害怕' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787661000' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep10/output/ep10-v2.mp4' 2>&1 | tee "$LOG_DIR/11-ep10.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep11: 2026-08-26 10:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP11｜表格看着正常，脚本为什么读出空列' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕CSV 的编码、表头与写回结果展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP11｜表格看着正常，脚本为什么读出空列' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787711400' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep11/output/ep11-v2.mp4' 2>&1 | tee "$LOG_DIR/12-ep11.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep12: 2026-08-26 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP12｜一大段 JSON 里，客户列表究竟藏在哪' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕沿着嵌套结构找到可用字段展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP12｜一大段 JSON 里，客户列表究竟藏在哪' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787747400' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep12/output/ep12-v2.mp4' 2>&1 | tee "$LOG_DIR/13-ep12.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep13: 2026-08-27 10:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP13｜新客户表拿到手，为什么不能立刻跑规则' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕先做五项可解释的数据体检展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP13｜新客户表拿到手，为什么不能立刻跑规则' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787797800' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep13/output/ep13-v2.mp4' 2>&1 | tee "$LOG_DIR/14-ep13.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep14: 2026-08-27 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP14｜三行客户明细，怎样回答“哪个来源最多”' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕按字段累计、排序，再保持统计口径展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP14｜三行客户明细，怎样回答“哪个来源最多”' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787833800' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep14/output/ep14-v2.mp4' 2>&1 | tee "$LOG_DIR/15-ep14.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep15: 2026-08-28 10:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP15｜订单显示已付款，金额却是 0，该相信哪个字段' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕多条规则并列保留异常原因展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP15｜订单显示已付款，金额却是 0，该相信哪个字段' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787884200' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep15/output/ep15-v2.mp4' 2>&1 | tee "$LOG_DIR/16-ep15.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep16: 2026-08-28 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP16｜日报不是把四个数字粘在一起，怎样让人看懂今天发生了什么' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕组织结果、命名文件并保留来源展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP16｜日报不是把四个数字粘在一起，怎样让人看懂今天发生了什么' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1787920200' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep16/output/ep16-v2.mp4' 2>&1 | tee "$LOG_DIR/17-ep16.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep17: 2026-08-29 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP17｜同一脚本在同事电脑找不到库，问题到底出在哪' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕解释器、venv 与 requirements 必须绑在一起展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP17｜同一脚本在同事电脑找不到库，问题到底出在哪' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1788006600' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep17/output/ep17-v2.mp4' 2>&1 | tee "$LOG_DIR/18-ep17.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep18: 2026-08-30 10:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP18｜一屏红字出现时，第一眼到底该看哪里' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕从 traceback 最后一行反向定位展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP18｜一屏红字出现时，第一眼到底该看哪里' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1788057000' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep18/output/ep18-v2.mp4' 2>&1 | tee "$LOG_DIR/19-ep18.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep19: 2026-08-30 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP19｜一行脏日期，为什么不该让两千行任务半途停掉' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕异常分流：记录、跳过与停止展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP19｜一行脏日期，为什么不该让两千行任务半途停掉' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1788093000' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep19/output/ep19-v2.mp4' 2>&1 | tee "$LOG_DIR/20-ep19.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep20: 2026-08-31 10:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP20｜脚本昨晚跑过，今天为什么没人知道它做了什么' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕日志保留无人值守运行轨迹展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP20｜脚本昨晚跑过，今天为什么没人知道它做了什么' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1788143400' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep20/output/ep20-v2.mp4' 2>&1 | tee "$LOG_DIR/21-ep20.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep21: 2026-08-31 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP21｜接口返回 200，为什么客户数据仍然不能直接用' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕请求、超时、状态、JSON 与字段检查展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP21｜接口返回 200，为什么客户数据仍然不能直接用' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1788179400' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep21/output/ep21-v2.mp4' 2>&1 | tee "$LOG_DIR/22-ep21.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep22: 2026-09-01 10:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP22｜文件夹里几十份日报，怎样不重名也不漏掉' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕扫描、筛选、独立输出与幂等命名展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP22｜文件夹里几十份日报，怎样不重名也不漏掉' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1788229800' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep22/output/ep22-v2.mp4' 2>&1 | tee "$LOG_DIR/23-ep22.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep23: 2026-09-01 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP23｜每换一个文件就改代码，风险究竟藏在哪里' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕命令行参数把变化写成使用契约展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP23｜每换一个文件就改代码，风险究竟藏在哪里' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1788265800' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep23/output/ep23-v2.mp4' 2>&1 | tee "$LOG_DIR/24-ep23.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep24: 2026-09-02 10:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP24｜作者不在场时，同事怎样判断这个工具能不能用' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕交付包开箱、运行与验收闭环展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP24｜作者不在场时，同事怎样判断这个工具能不能用' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1788316200' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep24/output/ep24-v2.mp4' 2>&1 | tee "$LOG_DIR/25-ep24.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep25: 2026-09-02 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP25｜什么时候该用类，把数据和动作放进同一个对象' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕类、对象、属性、方法、实例状态展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP25｜什么时候该用类，把数据和动作放进同一个对象' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1788352200' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep25/output/ep25-v2.mp4' 2>&1 | tee "$LOG_DIR/26-ep25.log"
echo "Sleeping before next upload..."
sleep "$UPLOAD_SLEEP_SECONDS"

echo 'Uploading ep26: 2026-09-03 20:30'
"$BILIUP_BIN" -u "$BILIUP_COOKIE_FILE" upload --submit web --copyright 1 --tid '130' --no-reprint 1 --cover '/Users/niu/project/AI/技术科普/python-basics-customer-course/publishing/bilibili/covers/python-basics-series.jpg' --title 'EP26｜学完 Python 基础后，怎样从空目录做出第一个可用工具' --desc '本集是《Python 基础客户教程：从会运行到能交付》的一部分，围绕全课程复盘、能力连接、上手项目路线展开。

配套博客：
https://www.niuwancheng.cn/blog/docs/devlanguage/python/basics-series/

课程目标：从运行脚本、表达数据和编写规则开始，逐步完成文件处理、异常排查、自动化与工具交付。' --dynamic 'EP26｜学完 Python 基础后，怎样从空目录做出第一个可用工具' --tag 'Python,Python基础,编程入门,自动化办公,数据处理,程序员,计算机技术' --dtime '1788438600' '/Users/niu/project/AI/技术科普/python-basics-customer-course/series-v2/ep26/output/ep26-v2.mp4' 2>&1 | tee "$LOG_DIR/27-ep26.log"
