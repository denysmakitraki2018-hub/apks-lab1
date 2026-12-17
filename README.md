# Лабораторна робота 1 — варіант 6

Початковий опис архітектури AI-агента **Build Engineer** для майбутнього TypeScript-проєкту. Передбачений стек: npm scripts для збирання та перевірок, Vitest для тестування і GitHub Actions для CI на Windows, Linux та macOS.

На цьому етапі описано лише архітектуру та правила агента. Код застосунку, тести, `package.json` і workflow-файли CI ще не створюються.

## Документація

- [Архітектура та взаємодія компонентів](docs/architecture.md)
- [Маніфест агента Build Engineer](.github/agents/build-engineer.agent.md)
- Навички: [`project-scaffold`](.github/skills/project-scaffold/SKILL.md), [`build-and-test`](.github/skills/build-and-test/SKILL.md), [`github-actions`](.github/skills/github-actions/SKILL.md)

## Команди VS Code

Slash-команди в `.github/prompts/` використовують custom agent `build-engineer`:

- `/git-init` — перевірка Git і налаштування `.gitignore`
- `/create-project` — виконання навички `project-scaffold`
- `/create-build` — виконання навички `build-and-test`
- `/create-actions` — виконання навички `github-actions`
- `/check` — read-only перевірка проєкту, збірки, тестів і CI
- `/lab1-init` — послідовне виконання п'яти команд із зупинкою при першій помилці

## Майбутній порядок роботи

Оркестратор `/lab1-init` координуватиме команди `git-init`, `create-project`, `create-build`, `create-actions` і `check`. Команди запускатимуться послідовно, а перевірка завершення підтверджуватиме наявність і узгодженість результатів. Prompt-файли задають майбутню поведінку агента й самі по собі не запускають команди. Код застосунку, тести та workflow CI цим завданням не створюються.
