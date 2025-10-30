组件库架构设计：
我设计了一个组件库，主要目标是提供一组高效、易用、可定制的前端 UI 组件，类似于 mantine UI。

1.架构概览
采用模块化设计，每个组件单独开发，测试和使用，同时组件库支持按需加载

#### 步骤概览

1. 初始化项目 npm init -y
2. monorepo
3. 配置
4. 项目位置

```yaml
packages:
  - "packages/*"
  - "apps/*"
```

3. 设计子包
4. 规范设计，可以用 dumi 调试，也可以搭一个项目调试
5. 规范设计

   1. js (eslint 、prettier) css（stylelint）
   2. 提交规范 (commitlint 做提交规范(feat 等), husky 做拦截)
   3. 拼写检查 spellcheck

6. eslint 代码质量检查
   eslint 添加 eslint.config.mjs
   安装
   "eslint": "9.6.0",
   "@eslint/js": "9.6.0",
   "typescript": "5.5.2",
   "typescript-eslint": "7.14.1"

7. cspell 拼写单词检查
   安装 cspell

   1. package.json 指明依赖
   2. 定义脚本
   3. 跑脚本测试

8. stylelint 样式规范管理
   安装 stylelint

9. husky ：用于 git hooks 管理
   "husky": "9.0.11",
   安装 husky 后，执行 npx husky init
   执行成功后，出现.husky 文件夹
   编写 pre-commit 脚本，通过该脚本实现拦截不规范代码提交
   添加脚本："prepare": "husky",

   ```bash
   #!/usr/bin/env sh
   . "$(dirname -- "$0")/_/husky.sh"
   echo "husky: pre-commit hook running..."
   pnpm lint:es
   ```

```
   当我们执行 git commit 时候，会被拦截
```

10. commitlint 提交规范管理

    1. 安装 commitlint 要结合 git-cz 用
       "commitlint": "19.3.0"
    2. 装 git-cz "cz-git": "1.9.3"
    3. 装 commitizen 4.2.4

       这三个一起用
       "husky": "9.0.11",
       "commitlint": "19.3.0",
       "cz-git": "1.9.3",
       "commitizen": "4.3.0",
       "@commitlint/config-conventional": "19.2.2"
       安装完上个后，去 package.json 配置一段东西

    4. ```json
       "config": {
           "commitizen": {
               "path": "node_modules/cz-git"
           }
       }
       ```

       ```

       ```

    5. 添加脚本： "commit": "git-cz"
    6. 创建 commitmessage 模板，来自与 cz-git
       commitlint.config.mjs

    执行 pnpm commit 就可以用这个模板了

11. 安装 lint-staged
    只对暂存区的文件做 lint 和格式化，不提交的文件不做 lint
    "lint-staged": "15.2.7"
    配置 lint-stage 字段在 package.json
