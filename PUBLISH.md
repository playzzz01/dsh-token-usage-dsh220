# 发布指南（dsh-token-usage-dsh220）

> 这份是给你自己看的操作清单：发布只需要 **3 条命令**，其余都已准备好。

## 0. 现状

- 包目录：`C:\Users\JCC_0211\Desktop\dsh-token-usage-dsh220`
- 包名 **`dsh-token-usage-dsh220`**（npm 上当前**未被占用**，可直接发布；原 npm 名 `dsh-token-usage` 被无关项目占用，所以改名）
- 版本 `0.2.2-ported.1`，MIT，含 `LICENSE` + 出处说明
- 产物：`lib/index.js`（Node 半边）、`lib/client.js`（浏览器闭包工厂）、`icon.svg`、`docs/screenshots/*.png`
- 打包命令已可用：`npm pack` → `dsh-token-usage-dsh220-0.2.2-ported.1.tgz`

## 1. 发布到 npm（一次登录，之后随时重发）

```sh
# 第一次：登录（只需要做一次，按提示在浏览器里授权）
npm login

# 发布（在包目录里执行）
cd "C:\Users\JCC_0211\Desktop\dsh-token-usage-dsh220"
npm publish --access public

# 以后每次改版本再发
npm version patch      # 自动改 package.json + 打 git tag（没有 git 仓库就手动改版本号）
npm publish
```

发布成功后别人就能：

```sh
dsh plugin --profile web add dsh-token-usage-dsh220@0.2.2-ported.1
```

验证：`npm view dsh-token-usage-dsh220 version` 应返回 `0.2.2-ported.1`。

## 2. 不发 npm，只发 GitHub Release（更简单，不需要账号配置）

```sh
npm pack                                   # 得到 tgz
gh release create v0.2.2-ported.1 ./dsh-token-usage-dsh220-0.2.2-ported.1.tgz --title "dsh-token-usage-dsh220 0.2.2-ported.1" --notes "DSH 0.2.2 适配版，详见 README.md"
```

（没有 `gh` CLI 也可以在网页上：仓库 → Releases → Draft a new release → 上传 tgz 附件。README 里已写好出处与安装说明，直接复制即可。）

别人安装：

```sh
dsh plugin --profile web add <下载到自己电脑的 tgz 路径>
```

## 3. 最省事的分发方式

直接把 `dsh-token-usage-dsh220-0.2.2-ported.1.tgz` 发给对方，对方在 DSH 的 **设置 → 插件 → 添加插件** 里填目录/tgz 安装即可。

## 4. 发布前自查（都已通过）

- [x] `package.json` 的 `engines.dsh` = `>=0.2.2-rc.3 <0.3.0`，peer 全对齐 `0.2.2-rc.5`
- [x] `cordis.patch.yml` 行 id / name 与包名一致（`dsh-token-usage-dsh220`）
- [x] 客户端 bundle 的 `__ModuleLoader__.load({ id })` 与包名一致（`dsh-token-usage-dsh220`）
- [x] `npm pack` 内容：`lib/`、`cordis.patch.yml`、`docs/screenshots/*.png`、`icon.svg`、`README.md`、`README_EN.md`、`LICENSE`
- [x] 出处/许可/改动清单写进 README（原仓库 hashdiana/dsh-token-usage，MIT，原作者署名）
- [x] 效果截图 4 张（真实运行截图）

## 5. 注意

- 发布是**公开行为**，`npm publish` 之后包名不可删除（72 小时内可 `npm unpublish`），发前确认版本号。
- 需要你自己的 npm 账号登录；我这边没有你的账号凭据，也不会向你索取密码或 token。
