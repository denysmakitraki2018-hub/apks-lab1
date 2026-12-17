# Використання проєкту

## Передумови

- Node.js і npm установлені та доступні в терміналі.
- Git доступний у `PATH`.
- Для slash-команд використовуйте VS Code Copilot Chat у корені проєкту.

## Початкове налаштування та перевірка

У Copilot Chat виконайте:

```text
/lab1-init
```

Команда послідовно перевіряє Git, готує TypeScript-застосунок, налаштовує npm scripts і CI workflow, а потім виконує перевірку. Вона зупиняється на першому невдалому кроці.

Щоб окремо перевірити вже налаштований проєкт, виконайте:

```text
/check
```

`/check` запускає доступні build- і test-перевірки, не встановлює залежності й не виправляє файли автоматично.

## Встановлення npm-залежностей

Виконуйте команди з кореня репозиторію.

**Windows PowerShell:**

```powershell
npm.cmd ci
```

**Linux / macOS:**

```sh
npm ci
```

`npm ci` встановлює залежності згідно з `package-lock.json`.

## Збирання

**Windows PowerShell:**

```powershell
npm.cmd run build
```

**Linux / macOS:**

```sh
npm run build
```

Зібрані файли з'являються в `dist/`.

## Тести

**Windows PowerShell:**

```powershell
npm.cmd test
```

**Linux / macOS:**

```sh
npm test
```

Vitest запускається в одноразовому режимі та повертає помилковий код завершення, якщо тест не пройшов.

## Запуск застосунку

Спершу виконайте збірку, потім запустіть застосунок:

**Windows PowerShell:**

```powershell
npm.cmd run build
npm.cmd run start
```

**Linux / macOS:**

```sh
npm run build
npm run start
```

Застосунок виводить `Hello, world!`.
