# Лабораторна робота 1 — варіант 6

TypeScript Hello World-застосунок і основа AI-агента **Build Engineer**. Проєкт використовує npm scripts для збирання та перевірок, Vitest для тестування і GitHub Actions для CI на Windows, Linux та macOS.

## Документація

- [Архітектура та взаємодія компонентів](docs/architecture.md)
- [Інструкції з використання](docs/usage.md)
- [Журнал взаємодії з AI](docs/ai-log.md)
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

## Початкове налаштування

Оркестратор `/lab1-init` запускає команди `git-init`, `create-project`, `create-build`, `create-actions` і `check` послідовно та зупиняється при першій помилці. Щоб переглянути команди локального запуску й історію перевірок, скористайтеся документами у розділі «Документація».
