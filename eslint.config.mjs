import js from '@eslint/js'
import tseslint from 'typescript-eslint'

export default tseslint.config({
    //继承自哪些配置
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    //哪些文件用
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    //哪些文件不用？
    ignores: ['node_modules/**', 'dist/**', 'apps/**/*/{tmp,.dumi}/**/*', '*.js', '**/*/build/**/*'],
    //语言选项
    languageOptions: {
        //转换器
        parser: tseslint.parser,
        //转换选项
        parserOptions: {
            //ts项目的tsconfig文件位置
            project: [],
            //ts配置根目录
            tsconfigRootDir: import.meta.dirname
        }
    },
    //自定义规则
    rules: {
        'no-console': 'off'
    }
})
