# Отчёт по лабораторной работе 4: Ethers tutorial - Block Explorer

ФИО, группа: ______
Ссылка на GitHub: ______

## 1. Описание работы
Создано React-приложение на Vite с библиотекой ethers.js 6.13. Реализованы: подключение к Sepolia через JsonRpcProvider, чтение баланса адреса, обозреватель трёх последних блоков с транзакциями, взаимодействие со смарт-контрактом VendingMachine через MetaMask, а также компонент для самостоятельно выбранного контракта (WETH в Sepolia).

## 2. Настройка провайдера
[скриншот кода App.jsx]
[скриншот консоли с _Network chainId 11155111n, sepolia]

## 3. BalanceReader
[скриншот кода]
[скриншот баланса адреса 0xeE2d...4010]

## 4. Block Explorer
[скриншот Block.jsx, Transaction.jsx, BlockExplorer.jsx]
[скриншот раскрытого блока и транзакции]

## 5. VendingMachine
[скриншот кода]
[скриншот: TOTAL, подключённый кошелёк, покупка, YOU HAVE]

## 6. Домашнее задание: WethReader
Контракт: 0xfFf9976782d46CC05630D1f6eBAb18b2324d6B14 (Sepolia). Вызываются name, symbol, decimals, totalSupply, balanceOf.
[скриншот кода]
[скриншот результата]

## 7. Репозиторий
[скриншот GitHub: файлы без node_modules, виден .gitignore]
