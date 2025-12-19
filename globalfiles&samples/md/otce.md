## Предупреждения о deprecated пакетах

Предупреждения о `rimraf@3.0.2`, `rimraf@2.7.1` и `glob@7.2.3` указывают, что эти пакеты устарели и больше не поддерживаются их авторами (версии до rimraf v4 и glob v9).  Эти зависимости обычно используются транзитивно (вложенно) другими пакетами в вашем проекте, поэтому они появляются автоматически при установке и не требуют немедленных действий — это нормальное явление в современных Node.js проектах.  Авторы верхнеуровневых пакетов постепенно обновляют их, но предупреждения безвредны для работы приложения.[1][2][3][4]

## Уязвимости (4 шт.)

Обнаружены 4 уязвимости: 3 низкого уровня (low) и 1 среднего (moderate) — это не критично для разработки, но стоит исправить.  Не используйте `npm audit fix --force` сразу, так как флаг `--force` может обновить пакеты до мажорных версий, что приведет к breaking changes и поломке кода.  Вместо этого сначала запустите `npm audit` для деталей.[5][6][7][8]

## Безопасное исправление уязвимостей

Выполните команды по порядку для безопасного исправления без риска поломок:

```
# 1. Посмотреть детали уязвимостей (обязательно!)
npm audit

# 2. Автоматическое исправление без breaking changes 
npm audit fix
```

Если уязвимости останутся (проверьте `npm audit`), добавьте overrides в `package.json` для принудительного использования безопасных версий проблемных пакетов.  Пример секции `overrides` (вставьте в конец `package.json` перед последней скобкой `}`):[6]

```json
"overrides": {
  "rimraf": "^5.0.0",
  "glob": "^10.0.0"
}
```

Затем выполните:
```
rm -rf node_modules package-lock.json
npm install
```

Это обновит устаревшие зависимости без `--force`.  После этого протестируйте проект: `npm run dev` или аналог. Если 94 пакета просят funding — игнорируйте, это стандартное уведомление (`npm fund` покажет детали, но необязательно).[9][1]

## Когда использовать --force

Только в крайнем случае (если moderate уязвимость критична для продакшена) и после бэкапа `package.json` / `package-lock.json`. После `npm audit fix --force` обязательно протестируйте всё приложение.[10][5]

[1](https://github.com/istanbuljs/nyc/issues/1563)
[2](https://forum.ionicframework.com/t/implications-of-deprecated-warnings-for-inflight-rimraf-and-glob/248570)
[3](https://www.telerik.com/forums/npm-warn-deprecated-is-this-normal)
[4](https://stackoverflow.com/questions/78566326/npm-warnings-when-using-npm-install-using-vite)
[5](https://dev.to/chaudharidevam/fixing-high-and-critical-vulnerabilities-in-npm-using-npm-audit-n6p)
[6](https://www.niraj.life/blog/understanding-npm-audit-fixing-vulnerabilities-nodejs/)
[7](https://stackoverflow.com/questions/67030285/what-did-a-npm-audit-fix-force-change-and-how-do-you-fix-it)
[8](https://spectralops.io/blog/a-developers-tutorial-to-using-npm-audit-for-dependency-scanning/)
[9](https://docs.npmjs.com/auditing-package-dependencies-for-security-vulnerabilities/)
[10](https://www.jit.io/resources/appsec-tools/npm-audit-fix-taking-nodejs-security-to-the-next-level)
[11](https://stackoverflow.com/questions/76240413/is-there-a-better-way-to-fix-npm-vulnerabilities)
[12](https://www.youtube.com/watch?v=vhsy9PPypP8)
[13](https://stackoverflow.com/questions/71635274/fixing-npm-vulnerabilities)
[14](https://stackoverflow.com/questions/61416717/what-does-npm-audit-fix-exactly-do)
[15](https://github.com/renovatebot/renovate/discussions/29265)
[16](https://www.reddit.com/r/angular/comments/14sag53/npm_audit_fix_does_not_fix_reported/)
[17](https://www.jit.io/resources/appsec-tools/npm-audit-to-protect-your-code)
[18](https://www.reddit.com/r/node/comments/1ek6f48/npm_vulnerabilities_100_how_to_fix/)
[19](https://community.weweb.io/t/npm-install-keeps-throwing-errors-when-creating-a-new-component/14178)
[20](https://www.reddit.com/r/react/comments/1fo9nie/should_i_be_concerned_about_deprecated_warnings/)