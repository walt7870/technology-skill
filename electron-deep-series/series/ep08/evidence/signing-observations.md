# EP08 signing observations

环境：DeskLab `out/DeskLab-darwin-arm64/DeskLab.app`，macOS arm64，2026-08-09。

`codesign -dv --verbose=4` 返回：

- `Format=app bundle with Mach-O thin (arm64)`
- `CodeDirectory ... flags=0x20002(adhoc,linker-signed)`
- `Signature=adhoc`
- `TeamIdentifier=not set`
- `Sealed Resources=none`

`spctl -a -vv --type execute` 返回：`code has no resources but signature indicates they must be present`。

这证明当前本机开发态产物可执行，但没有可供用户核验的开发者身份，也没有证明 Apple 公证成功。Windows 和 Linux 目标没有本机实测，脚本保留官方验证入口，不伪造跨平台通过状态。
