require("reflect-metadata");
const {
  Controller,
  Module,
  Post,
  Body,
  BadRequestException,
} = require("@nestjs/common");
const { NestFactory } = require("@nestjs/core");
const key = process.env.ROTATION_KEY;
if (!key) throw Error("Set ROTATION_KEY");
class Rotation {
  schedule(job) {
    if (
      !job ||
      !Number.isSafeInteger(job.id) ||
      job.id < 1 ||
      ![job.x, job.y].every((a) => Number.isInteger(a) && a >= 0 && a < 360)
    )
      throw new BadRequestException();
    const { id, x, y } = job;
    setTimeout(async () => {
      try {
        const res = await fetch("http://127.0.0.1:8080/api/rotation", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "X-Rotation-Key": key,
          },
          body: JSON.stringify({ id, x: (x + 45) % 360, y: (y + 75) % 360 }),
          signal: AbortSignal.timeout(3000),
        });
        if (!res.ok) console.error(id, res.status);
      } catch (e) {
        console.error(e.message);
      }
    }, 6000);
    return { id, delay: 6 };
  }
}
Controller("rotate")(Rotation);
Post()(
  Rotation.prototype,
  "schedule",
  Object.getOwnPropertyDescriptor(Rotation.prototype, "schedule"),
);
Body()(Rotation.prototype, "schedule", 0);
class App {}
Module({ controllers: [Rotation] })(App);
NestFactory.create(App).then((app) => app.listen(3100, "127.0.0.1"));
