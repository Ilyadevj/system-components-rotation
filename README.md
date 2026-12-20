# Отложенный поворот модели

Асинхронный сервис NestJS для [каталога компонентов](https://github.com/Ilyadevj/system_components). Node.js 22, npm ci, npm start. Перед запуском задайте переменную ROTATION_KEY с тем же значением, что у Go. Запускайте только один экземпляр сервиса, из этого репозитория либо из папки rotation основного проекта.

POST http://127.0.0.1:3100/rotate принимает JSON {"id":1,"x":15,"y":30}. Через 6 секунд сервис передаёт координаты (60,105) в PUT http://127.0.0.1:8080/api/rotation. Углы указаны в градусах. При остановке процесса ожидающие таймеры теряются. [Схема](https://github.com/Ilyadevj/system_components/blob/main/docs/extras/async.svg).
