# EP09 update observations

环境：本地隔离更新夹具，客户端选择器以 `version=1.0.0`、`platform=darwin`、`arch=arm64`、`channel=stable` 运行，2026-08-09。

| 元数据 | 结果 |
|---|---|
| `latest.json` 含 darwin/arm64/stable 1.1.0 | 选中 `DeskLab-darwin-arm64-1.1.0.zip` |
| `wrong-arch.json` 只有 darwin/x64 1.2.0 | `no-candidate` |
| `beta.json` 只有 darwin/arm64/beta 1.3.0 | `no-candidate` |

实验只验证元数据筛选和状态边界，不访问生产更新服务，不执行真实安装重启。Publisher 上传、feed 公网可达、签名验证和安装器切换仍需在发行环境分别验证。
