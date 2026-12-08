import app from "./index";

const port = Number(process.env.PORT || 4000);

app.listen({
  port,
  hostname: "0.0.0.0"
});

console.log(`Booking API running on port ${port}`);
